import { useEffect, useState } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import CategoryBreakdown from "./components/CategoryBreakdown";
import TransactionList from "./components/TransactionList";
import { INITIAL_TRANSACTIONS } from "./data/initialTransactions";
import { useLocalStorage } from "./hooks/useLocalStorage";
import {
  exportTransactionsToCsv,
  fetchExchangeRates,
} from "./services/currencyApi";

export default function App() {
  const [transactions, setTransactions] = useLocalStorage(
    "butcepulse_transactions",
    INITIAL_TRANSACTIONS
  );
  const [theme, setTheme] = useLocalStorage("butcepulse_theme", "light");
  const [currency, setCurrency] = useLocalStorage("butcepulse_currency", "TRY");
  const [editingItem, setEditingItem] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    sortBy: "date-desc",
  });
  const [ratesInfo, setRatesInfo] = useState({
    rates: { TRY: 1, USD: 0.0285, EUR: 0.0268 },
    date: new Date().toISOString().slice(0, 10),
    isLive: false,
    loading: true,
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    fetchExchangeRates().then((result) => {
      if (active) {
        setRatesInfo({ ...result, loading: false });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleRefreshRates = async () => {
    setRatesInfo((prev) => ({ ...prev, loading: true }));
    const result = await fetchExchangeRates();
    setRatesInfo({ ...result, loading: false });
  };

  const handleSaveTransaction = (record) => {
    if (editingItem) {
      setTransactions((prev) =>
        prev.map((item) => (item.id === record.id ? record : item))
      );
      setEditingItem(null);
    } else {
      setTransactions((prev) => [record, ...prev]);
    }
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
    if (editingItem?.id === id) {
      setEditingItem(null);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetDemo = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setEditingItem(null);
    setFilters({
      search: "",
      type: "all",
      category: "all",
      sortBy: "date-desc",
    });
  };

  return (
    <div className="app-shell">
      <Header
        currency={currency}
        onCurrencyChange={setCurrency}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
        ratesInfo={ratesInfo}
        onRefreshRates={handleRefreshRates}
        onExportCsv={() => exportTransactionsToCsv(transactions)}
        onResetDemo={handleResetDemo}
      />

      <main>
        <SummaryCards
          transactions={transactions}
          currency={currency}
          rates={ratesInfo.rates}
        />

        <div className="workspace-grid">
          <aside className="sidebar-stack">
            <TransactionForm
              key={editingItem ? editingItem.id : "new"}
              editingItem={editingItem}
              onSave={handleSaveTransaction}
              onCancelEdit={() => setEditingItem(null)}
            />
            <CategoryBreakdown
              transactions={transactions}
              currency={currency}
              rates={ratesInfo.rates}
            />
          </aside>

          <TransactionList
            transactions={transactions}
            filters={filters}
            onFilterChange={handleFilterChange}
            onEdit={(item) => setEditingItem(item)}
            onDelete={handleDeleteTransaction}
            currency={currency}
            rates={ratesInfo.rates}
          />
        </div>
      </main>

      <footer className="footer">
        <span>
          BütçePulse · Tarkan Konakçı — React (Vite) + Saf CSS + LocalStorage
        </span>
        <span>
          Döviz Verisi: Frankfurter API (
          {ratesInfo.isLive ? "Canlı" : "Yedek Kur"} · {ratesInfo.date})
        </span>
      </footer>
    </div>
  );
}
