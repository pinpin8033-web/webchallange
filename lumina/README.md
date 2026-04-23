# Lumina — Geleceği Aydınlat 🚀

Lumina, modern web teknolojileri kullanılarak geliştirilmiş, yüksek performanslı ve erişilebilir bir tek sayfalık ürün tanıtım (landing page) projesidir. 

Bu proje, özel olarak tasarlanmış küçük bir UI kütüphanesi içerir ve tamamen modüler bir yapıda inşa edilmiştir.

## ✨ Özellikler

- **Küçük UI Kütüphanesi:** `Button`, `Input`, `Card`, `Modal`, `Accordion` bileşenleri.
- **Tema Desteği:** SCSS değişkenleri ile yönetilen tam entegre Light/Dark mod.
- **Responsive Tasarım:** Mobil öncelikli (Mobile-first) yaklaşım ile 320px - 1440px arası kusursuz görünüm.
- **Erişilebilirlik (a11y):** Semantik HTML, klavye navigasyonu ve `aria-*` etiketleri ile tam uyum.
- **Form Doğrulama:** Yalın JavaScript (React State) ile istemci tarafı anlık validasyon.
- **Performans:** Lighthouse hedefi **90/100+** olarak belirlenmiş, gereksiz kütüphanelerden arındırılmış yalın mimari.

## 🛠️ Teknoloji Yığını

- **Framework:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Dil:** [TypeScript](https://www.typescriptlang.org/)
- **Stil:** [SCSS](https://sass-lang.com/) (BEM Metodolojisi)
- **Dışa Bağımlılık:** Harici hiçbir UI kütüphanesi (Tailwind, Bootstrap, MUI vb.) kullanılmamıştır.

## 📁 Mimari ve Klasör Yapısı

Proje, bileşenlerin (components) ve sayfa bölümlerinin (sections) birbirinden ayrıldığı modüler bir mimariye sahiptir:

```text
src/
├── components/       # Yeniden kullanılabilir, bağımsız UI bileşenleri
│   ├── Accordion/
│   ├── Button/
│   ├── Card/
│   ├── Input/
│   └── Modal/
├── sections/         # Sayfanın ana bölümleri (Hero, Features, Contact vb.)
├── styles/           # SCSS değişkenleri, mixin'ler ve global resetler
├── hooks/            # Custom React hook'ları (örn: useTheme)
├── App.tsx           # Ana sayfa birleşimi
└── main.tsx          # React kök dosyası