export default function Header({
  currency,
  onCurrencyChange,
  theme,
  onToggleTheme,
  ratesInfo,
  onRefreshRates,
  onExportCsv,
  onResetDemo,
}) {
  const usdRate = ratesInfo.rates?.USD
    ? (1 / ratesInfo.rates.USD).toFixed(2)
    : "—";
  const eurRate = ratesInfo.rates?.EUR
    ? (1 / ratesInfo.rates.EUR).toFixed(2)
    : "—";

  return (
    <header className="header">
      <div className="header__brand">
        <div className="header__logo">BP</div>
        <div>
          <h1 className="header__title">BütçePulse</h1>
          <p className="header__subtitle">
            Kişisel Gelir-Gider &amp; Canlı Döviz Takip Paneli
          </p>
        </div>
      </div>

      <div className="header__controls">
        <div className="rate-pill" title={`Kur tarihi: ${ratesInfo.date}`}>
          <span
            className={`rate-pill__dot ${
              ratesInfo.isLive ? "" : "rate-pill__dot--offline"
            }`}
          />
          <span>
            1 USD: <strong>{usdRate} ₺</strong> · 1 EUR:{" "}
            <strong>{eurRate} ₺</strong>
          </span>
          <button
            type="button"
            className="rate-pill__refresh"
            onClick={onRefreshRates}
            disabled={ratesInfo.loading}
          >
            {ratesInfo.loading ? "..." : "Yenile"}
          </button>
        </div>

        <div className="segmented" role="group" aria-label="Para birimi seçimi">
          {["TRY", "USD", "EUR"].map((code) => (
            <button
              key={code}
              type="button"
              className={currency === code ? "is-active" : ""}
              onClick={() => onCurrencyChange(code)}
            >
              {code}
            </button>
          ))}
        </div>

        <button type="button" className="icon-btn" onClick={onToggleTheme}>
          {theme === "dark" ? "Açık Tema" : "Koyu Tema"}
        </button>

        <button type="button" className="icon-btn" onClick={onExportCsv}>
          CSV İndir
        </button>

        <button type="button" className="icon-btn" onClick={onResetDemo}>
          Demo Sıfırla
        </button>
      </div>
    </header>
  );
}
