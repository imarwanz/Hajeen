import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const SOCIAL_HANDLE = "imarwanz";
const EMAIL = "marwan.qaid@me.com";

function App() {
  const [testerText, setTesterText] = useState("راينوز ستوديو — تجربة خط هجين");
  const [fontSize, setFontSize] = useState(72);
  const [letterSpacing, setLetterSpacing] = useState(0);

  const previewStyle = useMemo(
    () => ({
      fontSize: `${fontSize}px`,
      letterSpacing: `${letterSpacing}px`,
    }),
    [fontSize, letterSpacing]
  );

  return (
    <main className="site-shell" id="top">
      <section className="hero section-card">
        <header className="brand-header">
          <a className="logo-wrap" href="#top" aria-label="Rhinos Studio home">
            <img src="/images/logo.png" alt="Rhinos Studio" className="logo" />
          </a>
        </header>

        <div className="hero-copy">
          <p className="eyebrow">Typeface Showcase</p>
          <h1 className="display-title">هجين</h1>
          <p className="intro">
            مساحة بسيطة لعرض الخط الطباعي، تجربة الكتابة مباشرة، وتحميل النسخة التجريبية.
          </p>
        </div>
      </section>

      <section className="gallery section-card" aria-labelledby="gallery-title">
        <div className="section-heading">
          <p className="eyebrow">Specimens</p>
          <h2 id="gallery-title">صور من الخط</h2>
        </div>

        <div className="image-grid">
          <img src="/images/specimen-01.png" alt="Font specimen 1" />
          <img src="/images/specimen-02.png" alt="Font specimen 2" />
          <img src="/images/specimen-03.png" alt="Font specimen 3" />
        </div>
      </section>

      <section className="tester section-card" aria-labelledby="tester-title">
        <div className="section-heading">
          <p className="eyebrow">Font Tester</p>
          <h2 id="tester-title">جرّب الخط</h2>
          <p>اكتب أي عبارة، وعدّل الحجم والتباعد لمعاينة شكل الخط.</p>
        </div>

        <textarea
          className="tester-input"
          value={testerText}
          onChange={(event) => setTesterText(event.target.value)}
          aria-label="اكتب نص تجربة الخط"
        />

        <div className="controls" aria-label="Font tester controls">
          <label>
            <span>الحجم</span>
            <input
              type="range"
              min="28"
              max="150"
              value={fontSize}
              onChange={(event) => setFontSize(Number(event.target.value))}
            />
            <strong>{fontSize}px</strong>
          </label>

          <label>
            <span>التباعد</span>
            <input
              type="range"
              min="-4"
              max="12"
              value={letterSpacing}
              onChange={(event) => setLetterSpacing(Number(event.target.value))}
            />
            <strong>{letterSpacing}px</strong>
          </label>
        </div>

        <div className="preview-box" style={previewStyle} aria-live="polite">
          {testerText || "اكتب هنا لتجربة الخط"}
        </div>
      </section>

      <section className="download section-card" aria-labelledby="download-title">
        <div>
          <p className="eyebrow">Download</p>
          <h2 id="download-title">حمّل الخط</h2>
          <p>
            النسخة التجريبية متاحة للتحميل. للأوزان الكاملة من الخط، تواصل معي عبر الإيميل أو حسابات التواصل.
          </p>
        </div>

        <a className="download-button" href="/downloads/Hajeen-Regular.ttf" download>
          <span aria-hidden="true">↓</span>
          تحميل Hajeen Regular
        </a>
      </section>

      <footer className="footer section-card">
        <p>للأوزان الكاملة من الخط:</p>
        <div className="contact-links">
          <a href={`mailto:${EMAIL}`}>
            <span aria-hidden="true">✉</span>
            {EMAIL}
          </a>
          <a href={`https://instagram.com/${SOCIAL_HANDLE}`} target="_blank" rel="noreferrer">
            <span aria-hidden="true">IG</span>
            @{SOCIAL_HANDLE}
          </a>
          <a href={`https://x.com/${SOCIAL_HANDLE}`} target="_blank" rel="noreferrer">
            <span aria-hidden="true">X</span>
            @{SOCIAL_HANDLE}
          </a>
          <a href={`https://threads.net/@${SOCIAL_HANDLE}`} target="_blank" rel="noreferrer">
            <span aria-hidden="true">@</span>
            @{SOCIAL_HANDLE}
          </a>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
