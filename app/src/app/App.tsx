import { useMemo, useRef, useState } from 'react';
import { companyReference } from '../core/company-reference';
import { OfficeScene } from '../scene/OfficeScene';
import { buildOfficeSearchIndex, searchOfficeItems, type OfficeSearchItem } from '../scene/office-search';
import type { OfficePickEntry } from '../scene/office-geometry';
import sceneData from '../scene/generated/office-scene.json';

type SceneStatus = 'loading' | 'ready' | 'error' | 'closed';

const statusText: Record<SceneStatus, string> = {
  loading: 'Sahne yükleniyor…',
  ready: 'Sahne hazır',
  error: 'Sahne yüklenemedi',
  closed: 'Sahne kapalı',
};

const officeSearchIndex = buildOfficeSearchIndex(sceneData);
const roomNameById = new Map(
  officeSearchIndex.filter(item => item.entry.kind === 'room').map(item => [item.entry.id, item.entry.name]),
);

export function App() {
  const [selection, setSelection] = useState<OfficePickEntry | null>(null);
  const [cardOpen, setCardOpen] = useState(false);
  const [sceneOpen, setSceneOpen] = useState(true);
  const [sceneStatus, setSceneStatus] = useState<SceneStatus>('loading');
  const [sceneError, setSceneError] = useState<string | null>(null);
  const [sceneKey, setSceneKey] = useState(0);
  const [query, setQuery] = useState('');
  const [focusRequest, setFocusRequest] = useState<{ entryId: string; nonce: number } | null>(null);
  const sceneWrapRef = useRef<HTMLElement>(null);

  const searchResults = useMemo(() => searchOfficeItems(officeSearchIndex, query), [query]);

  const clearSelection = () => {
    setSelection(null);
    setCardOpen(false);
  };

  const toggleScene = () => {
    const nextOpen = !sceneOpen;
    setSceneOpen(nextOpen);
    setSceneStatus(nextOpen ? 'loading' : 'closed');
    setSceneError(null);
    clearSelection();
    setQuery('');
    setFocusRequest(null);
  };

  const retryScene = () => {
    setSceneKey(key => key + 1);
    setSceneStatus('loading');
    setSceneError(null);
    clearSelection();
    setFocusRequest(null);
  };

  const handleSceneSelect = (entry: OfficePickEntry) => {
    setSelection(entry);
    setCardOpen(true);
  };

  const selectFromSearch = (searchItem: OfficeSearchItem) => {
    // Yalnız sahne odağı/seçimi değişir; aktif rehber adımı ve kayıt burada tutulmaz, dolayısıyla etkilenmez.
    setSelection(searchItem.entry);
    setCardOpen(true);
    setFocusRequest({ entryId: searchItem.entry.id, nonce: Date.now() });
  };

  const closeCard = () => {
    // Kartı kapatmak vurguyu da temizler; hiçbir kalıcı kayda yazılmaz.
    clearSelection();
  };

  const returnToTask = () => {
    // Göreve dön: kart kapanır, sahnedeki vurgu ve (henüz bağlanmamış) rehber bağlamı korunur; odak sahne alanına döner.
    setCardOpen(false);
    sceneWrapRef.current?.focus();
  };

  const showCard = cardOpen && selection !== null;
  const roomName = selection?.roomId ? roomNameById.get(selection.roomId) : undefined;

  return (
    <>
      <a className="skip-link" href="#main">İçeriğe geç</a>
      <header className="site-header"><span>SyscureCorp</span></header>
      <main id="main" tabIndex={-1}>
        <div className="app-intro">
          <div>
            <h1>Öğren ve Uygula</h1>
            <p className="intro">{companyReference.people.length} kişilik şirketin 3B ofisinde öğren, uygula ve sonucu gör.</p>
          </div>
          <output className="scene-status">{statusText[sceneStatus]}</output>
        </div>

        <section className="office-layout" aria-label="3B ofis ve seçim bilgisi">
          <div>
            <div className="scene-tools">
              <div className="scene-search">
                <label htmlFor="office-search">Kişi, birim veya oda ara</label>
                <input
                  id="office-search"
                  type="search"
                  value={query}
                  disabled={!sceneOpen || sceneStatus === 'error'}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="Örn. Levent, birim kodu veya Sistem odası"
                  autoComplete="off"
                />
                {sceneOpen && sceneStatus !== 'error' && query.trim() && (
                  searchResults.length ? (
                    <ul className="search-results" aria-label="Arama sonuçları">
                      {searchResults.map(searchItem => (
                        <li key={`${searchItem.entry.kind}-${searchItem.entry.id}`}>
                          <button type="button" onClick={() => selectFromSearch(searchItem)}>
                            <span className="search-result-kind">{searchItem.kindLabel}</span>
                            <strong>{searchItem.title}</strong>
                            {searchItem.detail && <span>{searchItem.detail}</span>}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <output className="search-empty">Sonuç bulunamadı. Farklı bir kişi, birim kodu veya oda adı deneyin.</output>
                  )
                )}
              </div>
              <button type="button" className="scene-toggle" onClick={toggleScene}>
                {sceneOpen ? '3B ofisi kapat' : '3B ofisi aç'}
              </button>
            </div>

            <section className="scene-wrap" ref={sceneWrapRef} tabIndex={-1} aria-label="3B ofis sahnesi alanı">
              {sceneOpen && sceneStatus === 'error' && sceneError ? (
                <div className="scene-error scene-error-overlay" role="alert">
                  <p>{sceneError}</p>
                  <button type="button" onClick={retryScene}>Sahneyi yeniden dene</button>
                </div>
              ) : sceneOpen && (
                <OfficeScene
                  key={sceneKey}
                  selectedEntryId={selection?.id ?? null}
                  focusRequest={focusRequest}
                  onSelect={handleSceneSelect}
                  onReady={() => setSceneStatus('ready')}
                  onError={(message) => {
                    setSceneStatus('error');
                    setSceneError(message);
                  }}
                />
              )}
              {sceneOpen && sceneStatus === 'loading' && (
                <output className="scene-loading">Sahne yükleniyor…</output>
              )}
            </section>
          </div>

          <aside className="selection-panel" aria-live="polite">
            <h2>{showCard ? 'Seçili öğe' : 'Ofisten bir öğe seç'}</h2>
            {showCard ? (
              <>
                <p className="selection-kind">
                  {selection.kind === 'room' ? 'Oda' : selection.kind === 'desk' ? 'Masa / kişi' : 'Sistem veya ortak donatı'}
                </p>
                <strong>{selection.name}</strong>
                <p>Kimlik: <code>{selection.id}</code></p>
                {selection.roomId && <p>Oda: <code>{selection.roomId}</code></p>}
                {roomName && <p>Oda adı: {roomName}</p>}
                {selection.unitCode && <p>Birim: <code>{selection.unitCode}</code> - {selection.unitName}</p>}
                <div className="selection-actions">
                  <button type="button" onClick={returnToTask}>Göreve dön</button>
                  <button type="button" onClick={closeCard} aria-label="Seçim kartını kapat">Kapat</button>
                </div>
              </>
            ) : (
              <p>Oda, masa veya sistem odasındaki donatıya tıklayarak ya da yukarıdan arayarak temel bilgisini görebilirsin.</p>
            )}
          </aside>
        </section>
      </main>
    </>
  );
}
