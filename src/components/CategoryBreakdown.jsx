import { CATEGORIES } from "../data/initialTransactions";
import { formatMoney } from "../services/currencyApi";

export default function CategoryBreakdown({ transactions, currency, rates }) {
  const expenses = transactions.filter((item) => item.type === "expense");
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);

  const grouped = CATEGORIES.filter((cat) => cat.id !== "Gelir")
    .map((cat) => {
      const total = expenses
        .filter((item) => item.category === cat.id)
        .reduce((sum, item) => sum + item.amount, 0);
      const percent =
        totalExpense > 0 ? Math.round((total / totalExpense) * 100) : 0;
      return { ...cat, total, percent };
    })
    .filter((cat) => cat.total > 0)
    .sort((a, b) => b.total - a.total);

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <h2 className="panel__title">Kategori Dağılımı</h2>
          <p className="panel__caption">Giderlerin kategorilere göre payı</p>
        </div>
      </div>

      {grouped.length === 0 ? (
        <p className="empty-state">Henüz harcama kaydı bulunmuyor.</p>
      ) : (
        <div className="breakdown-list">
          {grouped.map((cat) => (
            <div key={cat.id} className="breakdown-item">
              <div className="breakdown-item__top">
                <span className="breakdown-item__name">
                  <span
                    className="breakdown-item__dot"
                    style={{ backgroundColor: cat.color }}
                  />
                  {cat.label}
                </span>
                <span>
                  <strong>{formatMoney(cat.total, currency, rates)}</strong> (%
                  {cat.percent})
                </span>
              </div>
              <div className="breakdown-item__track">
                <div
                  className="breakdown-item__fill"
                  style={{
                    width: `${cat.percent}%`,
                    backgroundColor: cat.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
