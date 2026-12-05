// Uygulamadaki bütün yazılar burada.
// Bir yazıyı değiştirmek için sadece bu dosyayı düzenlemek yeterli.

import type { Category } from './interfaces/Todo'

export const TEXTS = {
  appName: 'to-do',

  // Saate göre değişen karşılama yazısı
  greeting: {
    sabah: 'Günaydınlar',
    ogle: 'İyi Günler',
    aksam: 'İyi Akşamlar',
    gece: 'İyi Akşamlar',
  },

  // Bugün kaç görevin bittiğini gösteren satır
  progress: (done: number, total: number) => `Bugün ${total} notun ${done} tanesi bitti`,

  // Butonlar
  buttons: {
    add: 'Panoya ekle',
    save: 'Kaydet',
    cancel: 'Vazgeç',
    edit: 'Düzenle',
    delete: 'Panodan çıkar',
    confirmDelete: 'Evet, çıkar',
    moreDetails: '+ not, öncelik',
    clearDone: 'Bitenleri temizle',
    showDone: 'Göster',
    hideDone: 'Gizle',
    openLink: 'linke git',
  },

  // Not ekleme kutusundaki soluk ipucu yazıları
  placeholders: {
    genel: 'Aklındakini yaz...',
    spor: 'Bugün hangi spor?',
    okul: 'Hangi ders, hangi ödev?',
    bulusma: 'Kiminle, nerede?',
    ev: 'Evde ne yapılacak?',
    alinacaklar: 'Neler alınacak?',
    istek: 'Gözüne ne kestirdin?',
  } as Record<Category, string>,
  notePlaceholder: 'Küçük bir not (isteğe bağlı)',
  linkPlaceholder: 'Ürün linki (isteğe bağlı)',
  searchPlaceholder: 'Panoda ara...',

  // Bölüm başlıkları
  sections: {
    bugun: 'Bugün',
    yarin: 'Yarın',
    hafta: 'Bu hafta',
    haftasonu: 'Hafta sonu',
    sonra: 'Sonra',
    biten: 'Bitenler',
  },

  // Not eklerken hızlı tarih seçimi
  dateChoices: {
    bugun: 'Bugün',
    yarin: 'Yarın',
    haftasonu: 'Hafta sonu',
    sonra: 'Sonra',
    gun: 'Gün seç',
  },

  // Kategori isimleri
  categories: {
    genel: 'Genel',
    spor: 'Spor',
    okul: 'Okul',
    bulusma: 'Buluşma',
    ev: 'Ev işleri',
    alinacaklar: 'Alınacaklar',
    istek: 'İstek listesi',
  } as Record<Category, string>,
  allCategories: 'Hepsi',

  // Öncelik (raptiye rengi)
  priority: {
    title: 'Raptiye rengi önceliği gösterir',
    dusuk: 'Acelesi yok',
    orta: 'Normal',
    yuksek: 'Acil',
  },

  dateLabel: 'Ne zaman?',
  overdue: 'Gecikti',
  today: 'bugün',
  tomorrow: 'yarın',

  // Silmeden önce sorulan soru
  deleteQuestion: 'Bu notu panodan çıkaralım mı?',

  // Boş durumlar
  emptyBoard: 'Yapılacak bir iş yok...',
  emptySection: 'Burada not yok',
  emptySearch: 'Aradığın notu bulamadım',
  emptyCategory: (name: string) => `${name} için henüz not yok`,

  // Bir görev bitince rastgele biri çıkar
  doneMessages: ['Tamamlandı'],

  // Bugünün bütün görevleri bitince
  allDoneToday: 'Bugün her şeyi hallettin',

  dragHint: 'Notları sürükleyip sıralayabilirsin',
  themeTitle: 'Pano',
}
