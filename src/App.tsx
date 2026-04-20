import { useState, useEffect, useRef } from "react";

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < breakpoint);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [breakpoint]);
  return isMobile;
}

const LOGO_URL = "https://buzenovna.adaptive.ai/cdn/alfa-forex-logo-v2.png";
const LOGO_V3_URL = "https://buzenovna.adaptive.ai/cdn/alfa-forex-logo-v3.png";

export default function App() {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useFadeIn();
  const card1Ref = useFadeIn();
  const card2Ref = useFadeIn();
  const riskRef = useFadeIn();

  const fadeStyle: React.CSSProperties = {
    opacity: 0,
    transform: "translateY(28px)",
    transition: "opacity 0.6s ease, transform 0.6s ease",
  };

  return (
    <div style={{
      fontFamily: "'Arial', 'Helvetica Neue', sans-serif",
      color: "#1A1A1A",
      background: "#fff",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
    }}>

      {/* ── Disclaimer bar ──────────────────────────────────────────────── */}
      <div style={{ background: "#F5F5F5", borderBottom: "1px solid #E8E8E8", padding: "9px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 20, fontWeight: 400, color: "#1A1A1A", lineHeight: 1.6, margin: 0 }}>
            Совершение операций с беспоставочными внебиржевыми финансовыми инструментами имеет рискованный характер.
            Возможности получения прибыли неразрывно связаны с риском получения убытков.
            К клиентам не переходят право собственности и иные права на базовые активы.
          </p>
        </div>
      </div>

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header style={{
        background: "#fff",
        borderBottom: "1px solid #E8E8E8",
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 68,
        }}>

          {isMobile && (
            <button
              onClick={() => setMenuOpen((o) => !o)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 6, display: "flex", flexDirection: "column", gap: 5 }}
              aria-label="Меню"
            >
              <span style={{ display: "block", width: 22, height: 2, background: "#1A1A1A", borderRadius: 1 }} />
              <span style={{ display: "block", width: 22, height: 2, background: "#1A1A1A", borderRadius: 1 }} />
              <span style={{ display: "block", width: 22, height: 2, background: "#1A1A1A", borderRadius: 1 }} />
            </button>
          )}
        </div>
        {isMobile && menuOpen && (
          <div style={{ borderTop: "1px solid #E8E8E8", padding: "12px 0 16px" }}>
            <a href="#about" onClick={() => setMenuOpen(false)}
              style={{ display: "block", padding: "10px 0", color: "#1A1A1A", textDecoration: "none", fontSize: 16 }}>
              О компании
            </a>
            <a href="#contacts" onClick={() => setMenuOpen(false)}
              style={{ display: "block", padding: "10px 0", color: "#1A1A1A", textDecoration: "none", fontSize: 16 }}>
              Контакты
            </a>
          </div>
        )}
      </header>

      {/* ── Main ────────────────────────────────────────────────────────── */}
      <main style={{ flex: 1 }}>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section style={{
          background: "#EF3124",
          padding: isMobile ? "48px 24px 44px" : "72px 24px 64px",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", right: isMobile ? -80 : -40, top: -60, width: 340, height: 340, borderRadius: "50%", background: "rgba(255,255,255,0.07)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", right: isMobile ? 20 : 120, bottom: -100, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.05)", pointerEvents: "none" }} />
          <div ref={heroRef} style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1, ...fadeStyle }}>

            <img src={LOGO_V3_URL} alt="Альфа Форекс" style={{ height: isMobile ? 32 : 44, objectFit: "contain", marginBottom: 20, filter: "brightness(0) invert(1)" }} />
            <h1 style={{ fontSize: isMobile ? 17 : 20, fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: 16, maxWidth: 600 }}>
              ЗАО «Альфа-Маркетс Капитал»
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: isMobile ? 15 : 18, lineHeight: 1.7, maxWidth: 520 }}>
              Профессиональный участник финансового рынка Республики Беларусь
            </p>
          </div>
        </section>

        {/* ── Info cards ────────────────────────────────────────────────── */}
        <section id="about" style={{ padding: isMobile ? "40px 24px" : "64px 24px", background: "#fff" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 20 }}>

              {/* Card 1 — Company status */}
              <div ref={card1Ref} style={{
                background: "#fff", border: "1px solid #E8E8E8", borderRadius: 16,
                padding: isMobile ? "28px 24px" : "40px 36px",
                borderTop: "4px solid #EF3124",
                boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                ...fadeStyle, transitionDelay: "0.1s",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#FEF0EF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#EF3124" strokeWidth="2"/>
                      <path d="M12 7v5.5l3.5 2" stroke="#EF3124" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h2 style={{ fontSize: isMobile ? 17 : 20, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
                    ЗАО «Альфа-Маркетс Капитал»
                  </h2>
                </div>
                <p style={{ color: "#555", fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
                  Компания в данный момент проходит все необходимые процедуры в соответствии с законодательством Республики Беларусь.
                </p>
                <div style={{ background: "#FFF8F7", border: "1px solid #FADADD", borderRadius: 10, padding: "14px 16px", display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
                    <circle cx="9" cy="9" r="8" stroke="#EF3124" strokeWidth="1.5"/>
                    <path d="M9 5v5" stroke="#EF3124" strokeWidth="1.8" strokeLinecap="round"/>
                    <circle cx="9" cy="13" r="1" fill="#EF3124"/>
                  </svg>
                  <p style={{ margin: 0, color: "#c0392b", fontSize: 13, lineHeight: 1.6 }}>
                    О начале работы будет сообщено дополнительно.
                  </p>
                </div>
              </div>

              {/* Card 2 — Contacts */}
              <div id="contacts" ref={card2Ref} style={{
                background: "#fff", border: "1px solid #E8E8E8", borderRadius: 16,
                padding: isMobile ? "28px 24px" : "40px 36px",
                borderTop: "4px solid #1A1A1A",
                boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                ...fadeStyle, transitionDelay: "0.2s",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="5" width="18" height="14" rx="2" stroke="#1A1A1A" strokeWidth="2"/>
                      <path d="M3 8l9 6 9-6" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h2 style={{ fontSize: isMobile ? 17 : 20, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
                    Контактная информация
                  </h2>
                </div>
                <p style={{ color: "#555", fontSize: 15, lineHeight: 1.8, marginBottom: 24 }}>
                  Сайт находится под управлением ЗАО «Альфа-Маркетс Капитал»
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 1.5C5.79 1.5 4 3.29 4 5.5c0 3.5 4 9 4 9s4-5.5 4-9c0-2.21-1.79-4-4-4zm0 5.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" fill="#EF3124"/>
                      </svg>
                    </div>
                    <div>
                      <p style={{ margin: "0 0 2px", fontSize: 11, color: "#999", textTransform: "uppercase", letterSpacing: 0.5 }}>Адрес</p>
                      <p style={{ margin: 0, fontSize: 14, color: "#1A1A1A", lineHeight: 1.6 }}>
                        220030, Беларусь, г. Минск,<br />ул. Мясникова д. 27, пом. 34
                      </p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke="#EF3124" strokeWidth="1.4" fill="none"/>
                        <path d="M1.5 5.5l6.5 4 6.5-4" stroke="#EF3124" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
                      </svg>
                    </div>
                    <div>
                      <p style={{ margin: "0 0 2px", fontSize: 11, color: "#999", textTransform: "uppercase", letterSpacing: 0.5 }}>Email</p>
                      <a href="mailto:info@alfaforex.by"
                        style={{ color: "#EF3124", fontSize: 14, textDecoration: "none", fontWeight: 500 }}
                        onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                        onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                      >
                        info@alfaforex.by
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── Risk warning ──────────────────────────────────────────────── */}
        <section style={{ padding: isMobile ? "0 24px 48px" : "0 24px 64px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div ref={riskRef} style={{
              background: "#F9F9F9",
              border: "1px solid #E8E8E8",
              borderLeft: "4px solid #EF3124",
              borderRadius: "0 12px 12px 0",
              padding: isMobile ? "20px" : "28px 32px",
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
              ...fadeStyle, transitionDelay: "0.15s",
            }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
                <path d="M11 2L2 19h18L11 2z" stroke="#EF3124" strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
                <path d="M11 9v4" stroke="#EF3124" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="11" cy="15.5" r="0.9" fill="#EF3124"/>
              </svg>
              <div>
                <p style={{ fontWeight: 700, fontSize: 12, color: "#EF3124", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.6 }}>
                  Предупреждение о рисках
                </p>
                <p style={{ color: "#777", fontSize: 13, lineHeight: 1.8, margin: 0 }}>
                  Совершение операций с беспоставочными внебиржевыми финансовыми инструментами имеет рискованный характер.
                  Возможности получения прибыли неразрывно связаны с риском получения убытков.
                  К клиентам не переходят право собственности и иные права на базовые активы.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer style={{ background: "#1A1A1A", padding: isMobile ? "36px 24px 28px" : "48px 24px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "center",
            gap: 16,
            marginBottom: 24,
          }}>
            <img src={LOGO_URL} alt="Альфа Форекс" style={{ height: 40, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, margin: 0 }}>
              220030, Беларусь, г. Минск, ул. Мясникова д. 27, пом. 34
            </p>
          </div>
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 20,
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "center",
            gap: 10,
          }}>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, margin: 0 }}>
              © ЗАО «Альфа-Маркетс Капитал». Все права защищены.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#EF3124", display: "inline-block", animation: "blink 2s ease-in-out infinite" }} />
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, margin: 0 }}>
                Сайт находится в разработке
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>

    </div>
  );
}
