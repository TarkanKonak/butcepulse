# BütçePulse — Akıllı Harcama & Canlı Kur Takip Paneli

**BütçePulse**, kişisel gelir ve gider kayıtlarını kategorilere göre yönetmek, tarayıcıda kalıcı olarak saklamak (`LocalStorage`) ve ücretsiz uzak API (`Frankfurter API`) üzerinden çekilen güncel döviz kurlarıyla (`TRY`, `USD`, `EUR`) anlık bütçe analizi yapmak için geliştirilmiş modern bir React + Vite web uygulamasıdır.

- **Canlı Demo (Netlify):** `https://PROJE-ADIN.netlify.app` *(Yayın sonrası kendi Netlify linkinle güncelle)*
- **Geliştirici:** Tarkan Konakçı
- **Program:** Web Geliştirme; Yapay Zeka Proje Envanteri (2026)

---

## Temel Özellikler

- **Tam CRUD İşlemleri:** Yeni gelir/gider kaydı oluşturma (`Create`), arama/tür/kategori filtresi ve tutar-tarih sıralaması ile listeleme (`Read`), mevcut kaydı yerinde düzenleme (`Update`) ve kayıt silme (`Delete`).
- **Kalıcı Depolama (`LocalStorage`):** Tüm işlemler, seçilen para birimi ve koyu/açık tema tercihi özel `useLocalStorage` kancası ile tarayıcıda saklanır; sayfa yenilendiğinde kaybolmaz.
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

## Kurulum ve Yerel Çalıştırma

```bash
git clone https://github.com/KULLANICI_ADIN/butcepulse.git
cd butcepulse
npm install
npm run dev
```

Kod kalitesi ve üretim (production) derlemesi doğrulaması için:

```bash
npm run lint
npm run build
```

---

## Yapay Zekâ Destekli Geliştirme Süreci

Bu projenin geliştirilmesinde yapay zekâ asistanından (**Gemini**) aşağıdaki aşamalarda aktif olarak yararlanılmış, üretilen her çıktı yerel ortamda (`npm run lint` ve `npm run build`) test edilip doğrulanmıştır:

| Aşama | Yapay Zekânın Kullanım Şekli |
| :--- | :--- |
| **1. Fikir ve Planlama** | Yönerge hedeflerine uygun olarak CRUD akışı, ekran yerleşimi (iki sütunlu panel + KPI kartları) ve JSON işlem veri modeli planlandı. |
| **2. Bileşen ve Hook Üretimi** | `Header`, `SummaryCards`, `TransactionForm`, `CategoryBreakdown`, `TransactionList` bileşenleri ile `useLocalStorage` ve `currencyApi` modülleri geliştirildi. |
| **3. Stil ve Tasarım Sistemi** | Çoklu renk karmaşasından uzak sade arduvaz (`#0F172A`) ve zümrüt (`#0F766E`) marka paleti, Dark/Light tema değişkenleri ve mobil uyumlu CSS Grid kuralları yazıldı. |
| **4. Doğrulama ve Hata Ayıklama** | Uzak API erişim hatasına karşı yedek kur mekanizması, düzenleme formunun `key` ile güvenli sıfırlanması, CSV dışa aktarma Türkçe karakter desteği (`BOM`) ve ESLint uyumluluğu doğrulandı. |
| **5. Dokümantasyon ve Yayın** | Kurulum adımları, `netlify.toml` yapılandırması ve geliştirme sürecini belgeleyen bu `README.md` dosyası hazırlandı. |
