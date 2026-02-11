import { useEffect, useMemo, useState } from "react";
import Preloader from "./components/Preloader";
import { brand } from "./brand";
import "./App.css";

function App() {
  const [pageLoaded, setPageLoaded] = useState(document.readyState === "complete");
  const [minimumTimeElapsed, setMinimumTimeElapsed] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [isClosingPreloader, setIsClosingPreloader] = useState(false);

  const themeVariables = useMemo(
    () => ({
      "--brand-bg": brand.colors.background,
      "--brand-surface": brand.colors.surface,
      "--brand-accent": brand.colors.accent,
      "--brand-text": brand.colors.text,
      "--brand-muted": brand.colors.mutedText,
    }),
    [],
  );

  useEffect(() => {
    if (pageLoaded) {
      return undefined;
    }

    const handleLoad = () => {
      setPageLoaded(true);
    };

    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, [pageLoaded]);

  useEffect(() => {
    const minDelayTimeout = window.setTimeout(
      () => setMinimumTimeElapsed(true),
      brand.preloader.minDurationMs,
    );

    return () => {
      window.clearTimeout(minDelayTimeout);
    };
  }, []);

  useEffect(() => {
    // Fallback: evita que el preload se quede activo si el evento load no dispara.
    const fallbackTimeout = window.setTimeout(
      () => setPageLoaded(true),
      brand.preloader.maxDurationMs,
    );

    return () => {
      window.clearTimeout(fallbackTimeout);
    };
  }, []);

  useEffect(() => {
    const shouldStartClosing =
      showPreloader && !isClosingPreloader && pageLoaded && minimumTimeElapsed;

    if (!shouldStartClosing) {
      return undefined;
    }

    setIsClosingPreloader(true);

    const closeTimeout = window.setTimeout(() => {
      setShowPreloader(false);
      setIsClosingPreloader(false);
    }, brand.preloader.exitDurationMs);

    return () => {
      window.clearTimeout(closeTimeout);
    };
  }, [isClosingPreloader, minimumTimeElapsed, pageLoaded, showPreloader]);

  useEffect(() => {
    document.body.style.overflow = showPreloader ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showPreloader]);

  return (
    <div className="app" style={themeVariables}>
      {showPreloader && (
        <Preloader
          brandName={brand.name}
          logoSrc={brand.logoSrc}
          loadingLabel={brand.preloader.loadingLabel}
          isClosing={isClosingPreloader}
        />
      )}

      <main className="landing">
        <section className="hero">
          <p className="hero__kicker">React Preload Demo</p>
          <h1>
            Preloader estilo studio,
            <br />
            personalizado para tu marca.
          </h1>
          <p className="hero__description">
            Esta base ya trae animación de entrada para tu logo, transición de color y salida
            elegante antes de mostrar el contenido.
          </p>
          <div className="hero__actions">
            <button type="button">Ver servicios</button>
            <button type="button" className="hero__button--ghost">
              Agendar llamada
            </button>
          </div>
        </section>

        <section className="feature-grid">
          <article className="feature-card">
            <h2>Logo al centro</h2>
            <p>Soporta PNG/SVG. Solo reemplaza /public/logo.svg con tu archivo real.</p>
          </article>
          <article className="feature-card">
            <h2>Colores de marca</h2>
            <p>Edita src/brand.js y adapta fondo, acento y tipografía en segundos.</p>
          </article>
          <article className="feature-card">
            <h2>Tiempos de carga</h2>
            <p>Controla duración mínima, máximo de espera y salida del preloader.</p>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;
