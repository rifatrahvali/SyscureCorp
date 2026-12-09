import { useState } from 'react';
import { companyReference } from '../core/company-reference';
import { OfficeScene } from '../scene/OfficeScene';
import type { OfficePickEntry } from '../scene/office-geometry';

type SceneStatus = 'loading' | 'ready' | 'error' | 'closed';

const statusText: Record<SceneStatus, string> = {
  loading: 'Sahne yükleniyor…',
  ready: 'Sahne hazır',
  error: 'Sahne yüklenemedi',
  closed: 'Sahne kapalı',
};

export function App() {
  const [selection, setSelection] = useState<OfficePickEntry | null>(null);
  const [sceneOpen, setSceneOpen] = useState(true);
  const [sceneStatus, setSceneStatus] = useState<SceneStatus>('loading');
  const [sceneError, setSceneError] = useState<string | null>(null);

  const toggleScene = () => {
    const nextOpen = !sceneOpen;
    setSceneOpen(nextOpen);
    setSceneStatus(nextOpen ? 'loading' : 'closed');
    setSelection(null);
    setSceneError(null);
  };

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
            <button type="button" className="scene-toggle" onClick={toggleScene}>
              {sceneOpen ? '3B ofisi kapat' : '3B ofisi aç'}
            </button>
            {sceneOpen && (
              <OfficeScene
                onSelect={setSelection}
                onReady={() => setSceneStatus('ready')}
                onError={(message) => {
                  setSceneStatus('error');
                  setSceneError(message);
                }}
              />
            )}
            {sceneError && <p role="alert">{sceneError}</p>}
          </div>

          <aside className="selection-panel" aria-live="polite">
            <h2>{selection ? 'Seçili öğe' : 'Ofisten bir öğe seç'}</h2>
            {selection ? (
              <>
                <p className="selection-kind">
                  {selection.kind === 'room' ? 'Oda' : selection.kind === 'desk' ? 'Masa / kişi' : 'Sistem veya ortak donatı'}
                </p>
                <strong>{selection.name}</strong>
                <p>Kimlik: <code>{selection.id}</code></p>
                {selection.roomId && <p>Oda: <code>{selection.roomId}</code></p>}
                {selection.unitCode && <p>Birim: <code>{selection.unitCode}</code> - {selection.unitName}</p>}
              </>
            ) : (
              <p>Oda, masa veya sistem odasındaki donatıya tıklayarak temel bilgisini görebilirsin.</p>
            )}
          </aside>
        </section>
      </main>
    </>
  );
}
