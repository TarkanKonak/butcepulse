import { formatMoney } from "../services/currencyApi";

export default function SummaryCards({ transactions, currency, rates }) {
  const incomeList = transactions.filter((item) => item.type === "income");
  const expenseList = transactions.filter((item) => item.type === "expense");

  const totalIncome = incomeList.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenseList.reduce((sum, item) => sum + item.amount, 0);
  const netBalance = totalIncome - totalExpense;
  const savingsRate =
    totalIncome > 0
      ? Math.max(
          0,
          Math.round(((totalIncome - totalExpense) / totalIncome) * 100)
        )
      : 0;

  return (
    <section className="summary-grid" aria-label="Bütçe özeti">
      <article className="kpi-card">
        <span className="kpi-card__label">Net Bakiye</span>
        <strong className="kpi-card__value">
          {formatMoney(netBalance, currency, rates)}
        </strong>
        <span className="kpi-card__meta">Tasarruf oranı: %{savingsRate}</span>
      </article>

      <article className="kpi-card">
        <span className="kpi-card__label">Toplam Gelir</span>
        <strong className="kpi-card__value kpi-card__value--income">
          +{formatMoney(totalIncome, currency, rates)}
        </strong>
        <span className="kpi-card__meta">{incomeList.length} gelir kaydı</span>
      </article>

      <article className="kpi-card">
        <span className="kpi-card__label">Toplam Gider</span>
        <strong className="kpi-card__value kpi-card__value--expense">
          -{formatMoney(totalExpense, currency, rates)}
        </strong>
        <span className="kpi-card__meta">
          {expenseList.length} harcama kaydı
        </span>
      </article>

      <article className="kpi-card">
        <span className="kpi-card__label">Toplam İşlem</span>
        <strong className="kpi-card__value">{transactions.length}</strong>
        <span className="kpi-card__meta">LocalStorage ile senkronize</span>
      </article>
    </section>
  );
}
