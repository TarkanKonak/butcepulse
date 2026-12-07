import { CATEGORIES } from "../data/initialTransactions";
import { formatMoney } from "../services/currencyApi";

export default function TransactionList({
  transactions,
  filters,
  onFilterChange,
  onEdit,
  onDelete,
  currency,
  rates,
}) {
  const getCategoryColor = (categoryId) =>
    CATEGORIES.find((c) => c.id === categoryId)?.color ?? "#64748B";

  const filtered = transactions
    .filter((item) => {
      const q = filters.search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.note || "").toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const matchesType = filters.type === "all" || item.type === filters.type;
      const matchesCat =
        filters.category === "all" || item.category === filters.category;
      return matchesSearch && matchesType && matchesCat;
    })
    .sort((a, b) => {
      if (filters.sortBy === "amount-desc") return b.amount - a.amount;
      if (filters.sortBy === "amount-asc") return a.amount - b.amount;
      return b.date.localeCompare(a.date);
    });

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <h2 className="panel__title">İşlem Geçmişi</h2>
          <p className="panel__caption">
            {filtered.length} kayıt listeleniyor (Toplam {transactions.length})
          </p>
        </div>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Başlık veya not ara..."
          value={filters.search}
          onChange={(e) => onFilterChange("search", e.target.value)}
        />

        <select
          value={filters.type}
          onChange={(e) => onFilterChange("type", e.target.value)}
        >
          <option value="all">Tüm İşlemler</option>
          <option value="expense">Yalnızca Giderler</option>
          <option value="income">Yalnızca Gelirler</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) => onFilterChange("category", e.target.value)}
        >
          <option value="all">Tüm Kategoriler</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>

        <select
          value={filters.sortBy}
          onChange={(e) => onFilterChange("sortBy", e.target.value)}
        >
          <option value="date-desc">En Yeni Tarih</option>
          <option value="amount-desc">En Yüksek Tutar</option>
          <option value="amount-asc">En Düşük Tutar</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          Seçili filtrelere uygun kayıt bulunamadı.
        </div>
      ) : (
        <div className="table-wrap">
          <table className="tx-table">
            <thead>
              <tr>
                <th>İşlem</th>
                <th>Kategori</th>
                <th>Tarih</th>
                <th>Tutar</th>
                <th>Eylemler</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="tx-title">{item.title}</div>
                    {item.note && <div className="tx-note">{item.note}</div>}
                  </td>
                  <td>
                    <span className="category-badge">
                      <span
                        className="breakdown-item__dot"
                        style={{
                          backgroundColor: getCategoryColor(item.category),
                        }}
                      />
                      {item.category}
                    </span>
                  </td>
                  <td>{item.date}</td>
                  <td
                    className={`amount-cell ${
                      item.type === "income"
                        ? "amount-cell--income"
                        : "amount-cell--expense"
                    }`}
                  >
                    {item.type === "income" ? "+" : "-"}
                    {formatMoney(item.amount, currency, rates)}
                  </td>
                  <td>
                    <div className="row-actions">
                      <button type="button" onClick={() => onEdit(item)}>
                        Düzenle
                      </button>
                      <button
                        type="button"
                        className="btn-danger"
                        onClick={() => onDelete(item.id)}
                      >
                        Sil
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
