#!/usr/bin/env python3
"""Tek Katli Ofis Plani.svg dosyasindan 3B sanal ofis sahne JSON verisini uretir."""

from __future__ import annotations

import json
import os
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote

SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"
NS = {"svg": SVG_NS, "xlink": XLINK_NS}

# Ofis Yerlesimi.md mahremiyet ve teknik hacim kurallari
CLOSED_ROOMS = {
    "Mali İşler Direktörlüğü",
    "Finans ve Muhasebe",
    "İnsan Kaynakları ve İdari İşler Direktörlüğü",
    "İnsan Kaynakları",
    "Müşteri İlişkileri ve Çağrı Merkezi",
    "Bire bir görüşme",
    "WC ve lavabo",
    "Depo",
    "Temizlik odası",
}
RESTRICTED_ROOMS = {"Sistem odası"}
SEMI_OPEN_ROOMS = {
    "Genel Müdürlük",
    "Teknik Operasyonlar Direktörlüğü",
    "Ticari İşler Direktörlüğü",
    "Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri Direktörlüğü",
    "Satın Alma Direktörlüğü",
    "Bilgi Teknolojileri Direktörlüğü",
    "Toplantı odası",
    "Malzeme ve numune odası",
    "Müşteri görüşme odası",
}

def round_num(val: float) -> int | float:
    rounded = round(float(val), 4)
    return int(rounded) if rounded.is_integer() else rounded


def make_rect(x: float, y: float, w: float, h: float) -> dict[str, int | float]:
    return {
        "x": round_num(x),
        "y": round_num(y),
        "w": round_num(w),
        "h": round_num(h),
    }


def extract_numbers(path_d: str) -> list[float]:
    return [float(v) for v in re.findall(r"-?\d+(?:\.\d+)?", path_d)]


def resolve_privacy(room_name: str) -> str:
    if room_name in RESTRICTED_ROOMS:
        return "restricted"
    if room_name in CLOSED_ROOMS:
        return "closed"
    if room_name in SEMI_OPEN_ROOMS:
        return "semi-open"
    return "open"


def determine_wall(x1: float, y1: float, x2: float, y2: float, room_rect: dict[str, int | float]) -> str:
    rx, ry, rw, rh = room_rect["x"], room_rect["y"], room_rect["w"], room_rect["h"]
    mx, my = (x1 + x2) / 2.0, (y1 + y2) / 2.0
    distances = {
        "N": abs(my - ry),
        "S": abs(my - (ry + rh)),
        "W": abs(mx - rx),
        "E": abs(mx - (rx + rw)),
    }
    return min(distances, key=distances.get)


def find_room_index(rooms: list[dict], cx: float, cy: float, tol: float = 2.0) -> int | None:
    for idx, room in enumerate(rooms):
        r = room["rect"]
        if (r["x"] - tol) <= cx <= (r["x"] + r["w"] + tol) and (r["y"] - tol) <= cy <= (r["y"] + r["h"] + tol):
            return idx
    return None


def compute_relative_href(raw_href: str, svg_dir: Path, out_dir: Path) -> str:
    decoded = unquote(raw_href)
    target = (svg_dir / decoded).resolve()
    if not target.is_file():
        raise FileNotFoundError(f"Hedef belge bulunamadi: {target} (kaynak href: {raw_href})")
    rel = os.path.relpath(target, start=out_dir)
    return Path(rel).as_posix()


def parse_org_counts(org_path: Path, catalog_path: Path) -> tuple[set[str], set[str]]:
    org_text = org_path.read_text(encoding="utf-8")
    cat_text = catalog_path.read_text(encoding="utf-8")
    person_codes = set(re.findall(r"\bP\d{3}\b", org_text))
    # P045 siradaki kod tablosunda yer alir; kadro kismi 1-44 arasidir
    kadro_section = org_text.split("## Kodlar")[0]
    person_codes = set(re.findall(r"\bP\d{3}\b", kadro_section))
    unit_codes = set(re.findall(r"\[((?:ORG|DIR|DEP)-\d{3})\]", cat_text))
    return person_codes, unit_codes


def build_scene(svg_path: Path, out_dir: Path, org_path: Path, catalog_path: Path) -> dict:
    tree = ET.parse(svg_path)
    root = tree.getroot()
    svg_dir = svg_path.parent

    main_g = root.find("svg:g", NS)
    if main_g is None:
        raise ValueError("SVG icinde ana kat plani <g> katmani bulunamadi.")

    # Bina dis siniri (en buyuk #f9f5e9 / #2b4142 dikdortgeni)
    footprint_rect = None
    for el in main_g.findall("svg:rect", NS):
        if el.get("stroke") == "#2b4142" and el.get("stroke-width") == "6":
            footprint_rect = (
                float(el.get("x")),
                float(el.get("y")),
                float(el.get("width")),
                float(el.get("height")),
            )
            break
    if footprint_rect is None:
        raise ValueError("Bina dis siniri rect ogeleri arasinda bulunamadi.")

    fp_w, fp_h = round_num(footprint_rect[2]), round_num(footprint_rect[3])

    # 1. Odalari topla (stroke="#2b4142" ve stroke-width="3")
    rooms: list[dict] = []
    for el in main_g.findall("svg:rect", NS):
        if el.get("stroke") == "#2b4142" and el.get("stroke-width") == "3":
            rx = float(el.get("x"))
            ry = float(el.get("y"))
            rw = float(el.get("width"))
            rh = float(el.get("height"))
            rooms.append(
                {
                    "id": f"room-{len(rooms) + 1:02d}",
                    "name": "",
                    "category": "",
                    "privacy": "open",
                    "rect": make_rect(rx, ry, rw, rh),
                    "units": [],
                    "doors": [],
                    "windows": [],
                    "_nonlink_texts": [],
                }
            )

    # 2. Koridor koordinatlarini oda sinirlarindan deterministik cikar
    row_ys = sorted({(r["rect"]["y"], r["rect"]["y"] + r["rect"]["h"]) for r in rooms})
    # Beklenen bantlar: (0,252), (314,495), (495,676), (738,909)
    corridor_bands: list[tuple[float, float]] = []
    merged_bands: list[list[float]] = []
    for y0, y1 in row_ys:
        if not merged_bands or y0 > merged_bands[-1][1]:
            merged_bands.append([y0, y1])
        else:
            merged_bands[-1][1] = max(merged_bands[-1][1], y1)
    for i in range(len(merged_bands) - 1):
        corridor_bands.append((merged_bands[i][1], merged_bands[i + 1][0]))

    # GECIS alani (orta iki bantta odalar arasi bosluk)
    mid_y0, mid_y1 = merged_bands[1][0], merged_bands[1][1]
    mid_rooms = sorted(
        [r["rect"] for r in rooms if mid_y0 <= r["rect"]["y"] and (r["rect"]["y"] + r["rect"]["h"]) <= mid_y1],
        key=lambda rr: rr["x"],
    )
    gecis_rect = None
    for i in range(len(mid_rooms) - 1):
        right_edge = mid_rooms[i]["x"] + mid_rooms[i]["w"]
        next_left = mid_rooms[i + 1]["x"]
        if next_left - right_edge > 10:
            gecis_rect = make_rect(right_edge, mid_y0, next_left - right_edge, mid_y1 - mid_y0)
            break

    corridor_labels: list[tuple[float, float, str]] = []
    for el in main_g.findall("svg:text", NS):
        tx, ty = float(el.get("x")), float(el.get("y"))
        if find_room_index(rooms, tx, ty, tol=0.5) is None and el.text:
            corridor_labels.append((tx, ty, el.text.strip()))

    corridors: list[dict] = []
    candidate_corridor_rects = [
        make_rect(0, corridor_bands[0][0], fp_w, corridor_bands[0][1] - corridor_bands[0][0]),
        gecis_rect,
        make_rect(0, corridor_bands[1][0], fp_w, corridor_bands[1][1] - corridor_bands[1][0]),
    ]
    for idx, crect in enumerate(candidate_corridor_rects, start=1):
        if crect is None:
            continue
        cname = f"Koridor {idx}"
        for lx, ly, ltext in corridor_labels:
            if crect["x"] <= lx <= crect["x"] + crect["w"] and crect["y"] <= ly <= crect["y"] + crect["h"]:
                cname = ltext
                break
        corridors.append({"id": f"corridor-{idx:02d}", "name": cname, "rect": crect})

    # 3. Oda etiketleri, baglantilar, masalar, kapilar, pencereler ve donatilar
    children = list(main_g)
    desks_raw: list[dict] = []
    unit_entries: dict[str, dict] = {}
    fixtures: list[dict] = []
    fixture_counters: dict[str, int] = {}

    def next_fixture_id(ftype: str) -> str:
        fixture_counters[ftype] = fixture_counters.get(ftype, 0) + 1
        return f"{ftype}-{fixture_counters[ftype]:02d}"

    for i, el in enumerate(children):
        tag = el.tag.split("}")[-1]

        if tag == "text":
            tx, ty = float(el.get("x")), float(el.get("y"))
            r_idx = find_room_index(rooms, tx, ty)
            if r_idx is not None and el.text:
                rooms[r_idx]["_nonlink_texts"].append(
                    {
                        "x": tx,
                        "y": ty,
                        "text": el.text.strip(),
                        "font_size": float(el.get("font-size", "0")),
                    }
                )

        elif tag == "a":
            raw_href = el.get(f"{{{XLINK_NS}}}href")
            if not raw_href:
                continue
            rel_href = compute_relative_href(raw_href, svg_dir, out_dir)
            for sub in el:
                unit_code = sub.get("data-unit")
                person_num = sub.get("data-person")
                if unit_code:
                    texts = [t.text.strip() for t in sub.findall("svg:text", NS) if t.text]
                    t0 = sub.find("svg:text", NS)
                    tx, ty = float(t0.get("x")), float(t0.get("y"))
                    r_idx = find_room_index(rooms, tx, ty)
                    if r_idx is None:
                        raise ValueError(f"Birim odasi bulunamadi: {unit_code}")
                    # Yonetici/Ekip Odasi ust basligini ayir
                    if len(texts) >= 2 and texts[0].isupper() and len(texts[0]) > 3:
                        category_label = texts[0]
                        unit_name = " ".join(texts[1:])
                        if not rooms[r_idx]["category"]:
                            rooms[r_idx]["category"] = category_label
                        if not rooms[r_idx]["name"]:
                            rooms[r_idx]["name"] = unit_name
                    else:
                        unit_name = " ".join(texts)

                    unit_obj = {"code": unit_code, "name": unit_name, "href": rel_href}
                    rooms[r_idx]["units"].append(unit_obj)
                    unit_entries[unit_code] = {
                        "code": unit_code,
                        "name": unit_name,
                        "href": rel_href,
                        "parent_rel": str(Path(rel_href).parent),
                    }

                elif person_num:
                    p_code = f"P{int(person_num):03d}"
                    use_el = sub.find("svg:use", NS)
                    t_el = sub.find("svg:text", NS)
                    dx, dy = float(use_el.get("x")), float(use_el.get("y"))
                    pname = t_el.text.strip()
                    r_idx = find_room_index(rooms, dx + 31.0, dy + 20.67)
                    if r_idx is None:
                        raise ValueError(f"Personel masasi odasi bulunamadi: {p_code}")
                    desks_raw.append(
                        {
                            "id": p_code,
                            "code": p_code,
                            "name": pname,
                            "roomId": rooms[r_idx]["id"],
                            "rect": make_rect(dx, dy, 62.0, 41.34),
                            "href": rel_href,
                            "_parent_rel": str(Path(rel_href).parent),
                            "_room_idx": r_idx,
                        }
                    )

        elif tag == "path":
            stroke = el.get("stroke")
            sw = el.get("stroke-width")
            d_attr = el.get("d", "")
            nums = extract_numbers(d_attr)

            # Kapi aciklik cizgisi (#f9f5e9, stroke-width=6)
            if stroke == "#f9f5e9" and sw == "6" and len(nums) >= 4:
                x1, y1, x2, y2 = nums[0], nums[1], nums[2], nums[3]
                mx, my = (x1 + x2) / 2.0, (y1 + y2) / 2.0
                swing_y = my
                if i + 1 < len(children):
                    next_nums = extract_numbers(children[i + 1].get("d", ""))
                    if len(next_nums) >= 4:
                        swing_y = next_nums[3]
                r_idx = find_room_index(rooms, mx, (my + swing_y) / 2.0)
                if r_idx is None:
                    raise ValueError(f"Kapi odasi bulunamadi: {d_attr}")
                wall = determine_wall(x1, y1, x2, y2, rooms[r_idx]["rect"])
                width = round_num(abs(x2 - x1) if abs(x2 - x1) > 0 else abs(y2 - y1))
                rooms[r_idx]["doors"].append(
                    {
                        "x1": round_num(x1),
                        "y1": round_num(y1),
                        "x2": round_num(x2),
                        "y2": round_num(y2),
                        "wall": wall,
                        "width": width,
                        "doubleLeaf": False,
                    }
                )

            # Pencere seridi (#b6d5d1, stroke-width=7)
            elif stroke == "#b6d5d1" and sw == "7" and len(nums) >= 4:
                x1, y1, x2, y2 = nums[0], nums[1], nums[2], nums[3]
                mx, my = (x1 + x2) / 2.0, (y1 + y2) / 2.0
                r_idx = find_room_index(rooms, mx, my)
                if r_idx is None:
                    raise ValueError(f"Pencere odasi bulunamadi: {d_attr}")
                wall = determine_wall(x1, y1, x2, y2, rooms[r_idx]["rect"])
                rooms[r_idx]["windows"].append(
                    {
                        "x1": round_num(x1),
                        "y1": round_num(y1),
                        "x2": round_num(x2),
                        "y2": round_num(y2),
                        "wall": wall,
                    }
                )

            # WC kabin bolmeleri (v47 h22)
            elif stroke == "#889a92" and "v47 h22" in d_attr and len(nums) >= 2:
                px, py = nums[0], nums[1]
                r_idx = find_room_index(rooms, px + 15.0, py + 23.5)
                if r_idx is not None:
                    fid = next_fixture_id("wc-stall")
                    num = fixture_counters["wc-stall"]
                    fixtures.append(
                        {
                            "id": fid,
                            "type": "wc-stall",
                            "roomId": rooms[r_idx]["id"],
                            "rect": make_rect(px, py, 30.0, 47.0),
                            "label": f"WC Kabini {num}",
                        }
                    )

        elif tag == "rect":
            sw = el.get("stroke-width")
            if sw in {"3", "6"} or el.get("stroke") == "none":
                continue
            rx = float(el.get("x"))
            ry = float(el.get("y"))
            rw = float(el.get("width"))
            rh = float(el.get("height"))
            fill = el.get("fill")
            r_idx = find_room_index(rooms, rx + rw / 2.0, ry + rh / 2.0)
            if r_idx is None:
                continue

            if fill == "#526564":
                ftype = "rack-placeholder"
                fid = next_fixture_id(ftype)
                label = f"Kabin {fixture_counters[ftype]} (Şematik)"
            elif fill == "#d1b997":
                ftype = "meeting-table"
                fid = next_fixture_id(ftype)
                label = "Görüşme / Toplantı Masası"
            elif fill in {"#aab9aa", "#9ead98"}:
                ftype = "chair"
                fid = next_fixture_id(ftype)
                label = "Sandalye"
            elif fill == "#bbc6b3":
                ftype = "bench"
                fid = next_fixture_id(ftype)
                label = f"Bekleme Koltuğu {fixture_counters[ftype]}"
            elif fill == "#c2c2a8":
                ftype = "kitchen-counter"
                fid = next_fixture_id(ftype)
                label = "Mutfak Tezgahı"
            elif fill == "#cbd6d0" and rw == 23 and rh == 42:
                ftype = "vanity"
                fid = next_fixture_id(ftype)
                label = "Çift Lavabo Tezgahı"
            elif fill == "#d2cfbf":
                ftype = "storage-rack"
                fid = next_fixture_id(ftype)
                label = "Depolama Rafı"
            elif fill == "#ece6d4":
                ftype = "sample-plate"
                fid = next_fixture_id(ftype)
                label = "Numune Panosu"
            else:
                # Tezgah ici lavabo veya WC rezervuar gibi alt ogeleri ayri ekleme
                continue

            fixtures.append(
                {
                    "id": fid,
                    "type": ftype,
                    "roomId": rooms[r_idx]["id"],
                    "rect": make_rect(rx, ry, rw, rh),
                    "label": label,
                }
            )

        elif tag == "circle":
            cx = float(el.get("cx"))
            cy = float(el.get("cy"))
            radius = float(el.get("r"))
            r_idx = find_room_index(rooms, cx, cy)
            if r_idx is not None:
                fid = next_fixture_id("cafe-table")
                fixtures.append(
                    {
                        "id": fid,
                        "type": "cafe-table",
                        "roomId": rooms[r_idx]["id"],
                        "rect": make_rect(cx - radius, cy - radius, radius * 2.0, radius * 2.0),
                        "label": f"Dinlenme Masası {fixture_counters['cafe-table']}",
                    }
                )

    # 4. Oda adlari, kategorileri, cift kanat kapilar ve mahremiyet seviyeleri
    for room in rooms:
        nonlinks = sorted(room.pop("_nonlink_texts"), key=lambda item: item["y"])
        if not room["name"] and nonlinks:
            cats = [t["text"] for t in nonlinks if t["font_size"] <= 10.0 and t["text"].isupper()]
            titles = [t["text"] for t in nonlinks if t["font_size"] >= 16.0]
            if cats:
                room["category"] = cats[0]
            if titles:
                room["name"] = " ".join(titles)

        room["privacy"] = resolve_privacy(room["name"])

        # Ayni duvarda yan yana iki kapi varsa cift kanat olarak isaretle (GIRIS HOLU)
        doors = room["doors"]
        for idx_a in range(len(doors)):
            for idx_b in range(idx_a + 1, len(doors)):
                da, db = doors[idx_a], doors[idx_b]
                if da["wall"] == db["wall"] and abs(da["y1"] - db["y1"]) < 1e-3:
                    gap = min(abs(db["x1"] - da["x2"]), abs(da["x1"] - db["x2"]))
                    if gap <= 10.0:
                        da["doubleLeaf"] = True
                        db["doubleLeaf"] = True

    # 5. Masalara unitCode ve unitName eslemesi
    parent_to_unit = {u["parent_rel"]: u for u in unit_entries.values()}
    desks: list[dict] = []
    for d in sorted(desks_raw, key=lambda item: int(item["code"][1:])):
        r_idx = d.pop("_room_idx")
        parent_rel = d.pop("_parent_rel")
        room_units = rooms[r_idx]["units"]
        if len(room_units) == 1:
            matched_unit = room_units[0]
        else:
            matched_unit = parent_to_unit.get(parent_rel)
            if matched_unit is None:
                raise ValueError(f"Masa icin birim eslenemedi: {d['code']} ({parent_rel})")
        d["unitCode"] = matched_unit["code"]
        d["unitName"] = matched_unit["name"]
        desks.append(d)

    # 6. Dogrulamalar (Organizasyon Semasi & Birim Katalogu & sayimlar)
    expected_persons, expected_units = parse_org_counts(org_path, catalog_path)
    actual_persons = {d["code"] for d in desks}
    actual_units = set(unit_entries.keys())
    if actual_persons != expected_persons:
        raise AssertionError(f"Personel uyusmazligi: eksik={expected_persons - actual_persons}, fazla={actual_persons - expected_persons}")
    if actual_units != expected_units:
        raise AssertionError(f"Birim uyusmazligi: eksik={expected_units - actual_units}, fazla={actual_units - expected_units}")

    total_doors = sum(len(r["doors"]) for r in rooms)
    total_windows = sum(len(r["windows"]) for r in rooms)
    total_links = len(desks) + sum(len(r["units"]) for r in rooms)

    assert len(rooms) == 29, f"Beklenen 29 oda, bulunan {len(rooms)}"
    assert len(corridors) == 3, f"Beklenen 3 koridor, bulunan {len(corridors)}"
    assert total_doors == 32, f"Beklenen 32 kapi kanadi, bulunan {total_doors}"
    assert total_windows == 11, f"Beklenen 11 pencere, bulunan {total_windows}"
    assert len(desks) == 44, f"Beklenen 44 masa, bulunan {len(desks)}"
    assert len(actual_units) == 24, f"Beklenen 24 birim, bulunan {len(actual_units)}"
    assert total_links == 68, f"Beklenen 68 link, bulunan {total_links}"

    sys_rooms = [r for r in rooms if r["name"] == "Sistem odası"]
    assert len(sys_rooms) == 1
    sys_room = sys_rooms[0]
    assert sys_room["privacy"] == "restricted"
    assert len(sys_room["windows"]) == 0
    assert len(sys_room["doors"]) == 1 and sys_room["doors"][0]["wall"] == "S"
    assert not any(d["roomId"] == sys_room["id"] for d in desks)
    sys_racks = [f for f in fixtures if f["roomId"] == sys_room["id"] and f["type"] == "rack-placeholder"]
    assert len(sys_racks) == 2

    return {
        "meta": {
            "title": "SyscureCorp - 3B Sanal Ofis Yerleşim Taslağı",
            "stage": "Aşama 3 - Çıktı 1",
            "scaleNote": "Ölçeksiz şematik taslak (2000:909)",
            "footprint": {
                "width": fp_w,
                "height": fp_h,
                "wallHeight": 92,
                "wallThickness": 5,
            },
            "layers": {
                "active": ["shell", "furniture", "labels"],
                "upcoming": ["devices", "racks", "network"],
            },
        },
        "corridors": corridors,
        "rooms": rooms,
        "desks": desks,
        "fixtures": fixtures,
    }


def main() -> None:
    out_dir = Path(__file__).resolve().parent
    svg_path = (out_dir / "../Tek Katlı Ofis Planı.svg").resolve()
    org_path = (out_dir / "../../01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md").resolve()
    catalog_path = (out_dir / "../../01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md").resolve()
    out_json = out_dir / "ofis-sahnesi.json"

    scene = build_scene(svg_path, out_dir, org_path, catalog_path)
    out_json.write_text(json.dumps(scene, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(
        f"OK: {out_json} uretildi | "
        f"odalar={len(scene['rooms'])}, koridorlar={len(scene['corridors'])}, "
        f"kapilar={sum(len(r['doors']) for r in scene['rooms'])}, "
        f"pencereler={sum(len(r['windows']) for r in scene['rooms'])}, "
        f"masalar={len(scene['desks'])}, donatilar={len(scene['fixtures'])}"
    )


if __name__ == "__main__":
    main()
