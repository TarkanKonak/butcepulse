import { useState } from "react";
import { CATEGORIES } from "../data/initialTransactions";

export default function TransactionForm({ editingItem, onSave, onCancelEdit }) {
  const [title, setTitle] = useState(editingItem?.title ?? "");
  const [amount, setAmount] = useState(
    editingItem ? String(editingItem.amount) : ""
  );
  const [type, setType] = useState(editingItem?.type ?? "expense");
  const [category, setCategory] = useState(editingItem?.category ?? "Gıda");
  const [date, setDate] = useState(
    editingItem?.date ?? new Date().toISOString().slice(0, 10)
  );
  const [note, setNote] = useState(editingItem?.note ?? "");

  const handleTypeChange = (nextType) => {
    setType(nextType);
    if (nextType === "income") {
      setCategory("Gelir");
    } else if (category === "Gelir") {
      setCategory("Gıda");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const numericAmount = parseFloat(amount);

    if (!title.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
      return;
    }

    onSave({
      id: editingItem ? editingItem.id : `tx-${Date.now()}`,
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date,
      note: note.trim(),
    });

    if (!editingItem) {
      setTitle("");
      setAmount("");
      setNote("");
    }
  };

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <h2 className="panel__title">
            {editingItem ? "Kaydı Düzenle" : "Yeni İşlem Ekle"}
          </h2>
          <p className="panel__caption">
            Tüm tutarlar TL (₺) bazlı kaydedilir ve canlı kurla çevrilir.
          </p>
        </div>
      </div>

      <form className="tx-form" onSubmit={handleSubmit}>
        <div className="tx-form__type-toggle">
          <button
            type="button"
            className={type === "expense" ? "active-expense" : ""}
            onClick={() => handleTypeChange("expense")}
          >
            Gider
          </button>
          <button
            type="button"
            className={type === "income" ? "active-income" : ""}
            onClick={() => handleTypeChange("income")}
          >
            Gelir
          </button>
        </div>

        <div className="tx-form__field">
          <label htmlFor="tx-title">İşlem Başlığı</label>
          <input
            id="tx-title"
            type="text"
            placeholder="Örn. Market alışverişi, Elektrik faturası"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="tx-form__row">
          <div className="tx-form__field">
            <label htmlFor="tx-amount">Tutar (₺)</label>
            <input
              id="tx-amount"
              type="number"
              min="1"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="tx-form__field">
            <label htmlFor="tx-date">Tarih</label>
            <input
              id="tx-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="tx-form__field">
          <label htmlFor="tx-category">Kategori</label>
          <select
            id="tx-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="tx-form__field">
          <label htmlFor="tx-note">Kısa Not (İsteğe bağlı)</label>
          <input
            id="tx-note"
            type="text"
            placeholder="Örn. Taksit, açıklama veya etiket"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div className="tx-form__actions">
          <button type="submit" className="btn-primary">
            {editingItem ? "Değişiklikleri Kaydet" : "Listeye Ekle"}
          </button>
          {editingItem && (
            <button
              type="button"
              className="btn-secondary"
              onClick={onCancelEdit}
            >
              İptal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
