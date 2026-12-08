export function App() {
  return (
    <>
      <a className="skip-link" href="#main">İçeriğe geç</a>
      <header className="site-header"><span>SyscureCorp</span></header>
      <main id="main" tabIndex={-1}>
        <h1>Öğren ve Uygula</h1>
        <p className="intro">Bir şirketin BT dünyasını adım adım keşfet.</p>
        <p>44 kişilik şirketin 3B ofisinde öğren, uygula ve yaptığın değişikliklerin sonucunu gör.</p>
        <p className="notice">Çalışma alanı hazırlanıyor. Rehber ve 3B ofis henüz bu sürümde kullanıma açılmadı.</p>
      </main>
    </>
  );
}
