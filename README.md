# to-do

Mantar pano görünümünde bir yapılacaklar uygulaması. Her görev panoya raptiyeyle tutturulmuş bir yapışkan not gibi durur. Web Geliştirme JavaScript eğitimi proje ödevi olarak React, TypeScript ve Tailwind CSS ile hazırlandı.

**Canlı demo:** _Netlify linki buraya eklenecek_

![Uygulama ekran görüntüsü](docs/screenshot.jpg)

## Özellikler

- **Ekleme:** Görev başlık, kategori, not ve öncelikle panoya eklenebilir. Tarih olarak Bugün, Yarın, Hafta sonu veya Sonra seçilebilir. İstenirse takvimden herhangi bir gün de seçilebilir.
- **Listeleme:** Notlar Bugün, Yarın, Bu hafta, Hafta sonu, Sonra ve Bitenler bölümlerinde görünür. Kategoriye göre filtrelenebilir ve aranabilir.
- **Güncelleme:** Not düzenlenebilir ve tamamlandı olarak işaretlenebilir. Notlar sürüklenerek sıralanabilir.
- **Silme:** Not, onay sorusundan sonra panodan çıkarılabilir. Biten notlar topluca temizlenebilir.
- Raptiye rengi önceliği gösterir: kırmızı acil, sarı normal, yeşil acelesi yok.
- Kategoriler: Genel, Spor, Okul, Buluşma, Ev işleri, Alınacaklar ve İstek listesi. İstek listesindeki ürünlere link eklenebilir.
- Altı pano teması var: Mantar, Gece, Turkuaz, Sonbahar, Dreamcore ve Dark Academia. Seçilen tema hatırlanır.
- Görev tamamlanınca üstü kalemle çizilir ve küçük bir konfeti çıkar.
- Tarihi geçen notlarda "Gecikti" yazar.
- Veriler tarayıcının **LocalStorage** alanında saklanır. Sayfa yenilenince kaybolmaz.
- Uygulamadaki bütün yazılar tek bir dosyada toplandı (`src/texts.ts`).

### Temalar

![Pano temaları](docs/temalar.jpg)

## Kullanılan teknolojiler

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [dnd-kit](https://dndkit.com) (sürükle bırak)
- [canvas-confetti](https://github.com/catdad/canvas-confetti)
- Caveat ve Patrick Hand yazı tipleri (Fontsource)
- LocalStorage
- Netlify

## Klasör yapısı

```
src/
├── components/            # Arayüz parçaları
│   ├── BoardSection.tsx   # Pano bölümleri ve sürükleme
│   ├── CategoryFilter.tsx # Kategori etiketleri
│   ├── Icons.tsx          # El çizimi tarzında ikonlar
│   ├── NoteForm.tsx       # Not ekleme ve düzenleme formu
│   ├── PushPin.tsx        # Raptiye
│   ├── StickyNote.tsx     # Yapışkan not
│   ├── ThemePicker.tsx    # Tema seçimi
│   └── Toast.tsx          # Kısa bilgi mesajı
├── pages/
│   └── HomePage.tsx       # Ana sayfa
├── interfaces/            # TypeScript tipleri
│   ├── Theme.ts
│   └── Todo.ts
├── hooks/
│   ├── useTheme.ts        # Tema seçimi ve kaydı
│   └── useTodos.ts        # Ekle, güncelle, sil, sırala
├── utils/
│   ├── dates.ts           # Tarih ve bölüm hesapları
│   └── storage.ts         # LocalStorage işlemleri
├── texts.ts               # Uygulamadaki bütün yazılar
├── App.tsx
├── main.tsx
└── index.css              # Pano temaları ve dokular
```

## Kurulum

```bash
npm install
npm run dev
```

Uygulama http://localhost:5173 adresinde açılır.

Yayın için derleme:

```bash
npm run build
```

## Netlify ile yayına alma

Projede `netlify.toml` dosyası hazır. Netlify'da "Add new site" ve "Import an existing project" seçilip GitHub reposu bağlanır. Build komutu `npm run build`, yayın klasörü `dist` olarak otomatik gelir.