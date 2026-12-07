const FALLBACK_RATES = {
  TRY: 1,
  USD: 0.0285,
  EUR: 0.0268,
};

export async function fetchExchangeRates() {
  try {
    const response = await fetch(
      "https://api.frankfurter.app/latest?from=TRY&to=USD,EUR"
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    return {
      rates: {
        TRY: 1,
        USD: data.rates?.USD ?? FALLBACK_RATES.USD,
        EUR: data.rates?.EUR ?? FALLBACK_RATES.EUR,
      },
      date: data.date || new Date().toISOString().slice(0, 10),
      isLive: true,
    };
  } catch (error) {
    console.warn("Canlı kur API erişilemedi, yedek kurlar kullanılıyor:", error);
    return {
      rates: FALLBACK_RATES,
      date: new Date().toISOString().slice(0, 10),
      isLive: false,
    };
  }
}

export function formatMoney(amountInTry, currency, rates) {
  const rate = rates?.[currency] ?? 1;
  const converted = amountInTry * rate;

  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);
}

export function exportTransactionsToCsv(transactions) {
  const headers = ["Tarih", "Başlık", "Tür", "Kategori", "Tutar (TRY)", "Not"];
  const rows = transactions.map((item) => [
    item.date,
    `"${String(item.title).replace(/"/g, '""')}"`,
    item.type === "income" ? "Gelir" : "Gider",
    item.category,
    item.amount,
    `"${String(item.note || "").replace(/"/g, '""')}"`,
  ]);

  const csvContent =
    "\uFEFF" +
    [headers.join(";"), ...rows.map((row) => row.join(";"))].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `butcepulse-islemler-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
