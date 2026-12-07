# BütçePulse — Akıllı Harcama & Canlı Kur Takip Paneli

**BütçePulse**, kişisel gelir ve gider kayıtlarını kategorilere göre yönetmek, tarayıcıda kalıcı olarak saklamak (`LocalStorage`) ve ücretsiz uzak API (`Frankfurter API`) üzerinden çekilen güncel döviz kurlarıyla (`TRY`, `USD`, `EUR`) anlık bütçe analizi yapmak için geliştirilmiş modern bir React + Vite web uygulamasıdır.

- **Canlı Demo (Netlify):** [https://butcepulse.netlify.app](https://butcepulse.netlify.app)
- **GitHub Deposu:** [https://github.com/TarkanKonak/butcepulse](https://github.com/TarkanKonak/butcepulse)
- **Geliştirici:** Tarkan Konakçı
- **Program:** Web Geliştirme; Yapay Zeka Proje Envanteri (2026)

---

## Temel Özellikler

- **Tam CRUD İşlemleri:** Yeni gelir/gider kaydı oluşturma (`Create`), arama/tür/kategori filtresi ve tutar-tarih sıralaması ile listeleme (`Read`), mevcut kaydı yerinde düzenleme (`Update`) ve kayıt silme (`Delete`).
- **Kalıcı Depolama (`LocalStorage`):** Tüm işlemler, seçilen para birimi ve koyu/açık tema tercihi özel `useLocalStorage` kancası ile tarayıcıda saklanır; sayfa yenilendiğinde veriler kaybolmaz.
- **Canlı Döviz Kuru Entegrasyonu (`fetch`):** Açık kaynaklı Frankfurter API üzerinden güncel `TRY → USD` ve `TRY → EUR` kurları çekilir; ağ hatası durumunda otomatik yedek kur mekanizması devreye girer.
- **Kategori Dağılımı ve Özet KPI Kartları:** Net bakiye, tasarruf oranı, toplam gelir/gider kartları ve giderlerin kategorilere göre yüzdesel dağılım çubukları.
- **CSV Dışa Aktarma:** Mevcut işlem listesini tek tıkla Excel uyumlu UTF-8 `.csv` raporu olarak indirme.
- **Modern ve Responsive Arayüz:** Harici CSS çatısı yükü olmadan saf CSS (`variables.css` + `main.css`), CSS Grid/Flexbox düzeni ve Koyu/Açık tema desteği.

---

## Kullanılan Teknolojiler

- **Ön Yüz Çatısı:** React 18 + Vite 6
- **Stil Mimarisi:** Saf CSS (CSS Custom Properties, CSS Grid & Flexbox, Responsive Media Queries)
- **Veri ve API:** JavaScript `fetch` API (Frankfurter API), `LocalStorage`
- **Kod Kalitesi & Yayın:** ESLint, Git, GitHub, Netlify (`netlify.toml`)

---

## Proje Dizin Yapısı

```text
butcepulse/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CategoryBreakdown.jsx
│   │   ├── Header.jsx
│   │   ├── SummaryCards.jsx
│   │   ├── TransactionForm.jsx
│   │   └── TransactionList.jsx
│   ├── data/
│   │   └── initialTransactions.js
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── services/
│   │   └── currencyApi.js
│   ├── styles/
│   │   ├── main.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js