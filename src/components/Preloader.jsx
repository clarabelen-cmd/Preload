import "./Preloader.css";

function Preloader({ brandName, logoSrc, loadingLabel, isClosing }) {
  const preloaderClassName = `preloader ${isClosing ? "preloader--closing" : ""}`;

  return (
    <div className={preloaderClassName} role="status" aria-live="polite" aria-label="Cargando sitio">
      <div className="preloader__layer preloader__layer--base" />
      <div className="preloader__layer preloader__layer--accent" />
      <div className="preloader__layer preloader__layer--curtain" />

      <div className="preloader__content">
        {logoSrc ? (
          <img className="preloader__logo" src={logoSrc} alt={`Logo de ${brandName}`} />
        ) : (
          <span className="preloader__text-logo">{brandName}</span>
        )}

        <p className="preloader__label">{loadingLabel}</p>

        <div className="preloader__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

export default Preloader;
