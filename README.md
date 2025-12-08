# Slady — Sock Blocker Generator 🧶

A free, open-source web application for generating custom 3D-printable sock blockers. Create perfectly sized blockers for drying your hand-knitted socks.

**[Live Demo →](https://slady.vercel.app)** *(update with your actual URL)*

![Slady Preview](public/hero-image.png)

## ✨ Features

- **Custom Sizing** — Generate blockers for any EU shoe size (24-50)
- **Parametric Design** — Adjust thickness, hole size, spacing, and more
- **Browser-Based** — No software installation required
- **Multi-Language** — Available in English, Russian, Ukrainian, and Polish
- **Free STL Export** — Download ready-to-print files instantly
- **Live 3D Preview** — See your blocker before downloading

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ulanenko/slady.git
cd slady

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

- **[Next.js 14](https://nextjs.org/)** — React framework with App Router
- **[OpenSCAD WASM](https://github.com/nichecraftdev/openscad-wasm-prebuilt)** — 3D CAD engine running in browser
- **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)** — React renderer for Three.js
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first styling
- **[TypeScript](https://www.typescriptlang.org/)** — Type safety

## 📁 Project Structure

```
slady/
├── app/
│   ├── page.tsx              # Landing page
│   ├── generator/
│   │   └── page.tsx          # Generator page
│   ├── components/
│   │   ├── ParameterControls.tsx
│   │   ├── STLGenerator.tsx
│   │   ├── STLPreview.tsx
│   │   └── LanguageSwitcher.tsx
│   └── providers.tsx
├── lib/
│   └── i18n/                 # Internationalization
│       ├── translations/
│       │   ├── en.json
│       │   ├── ru.json
│       │   ├── uk.json
│       │   └── pl.json
│       ├── LanguageContext.tsx
│       └── index.ts
└── public/
    └── *.png                 # Images
```

## 🌍 Adding a New Language

1. Create a new translation file in `lib/i18n/translations/`:
   ```bash
   cp lib/i18n/translations/en.json lib/i18n/translations/de.json
   ```

2. Translate all strings in the new file

3. Register the language in `lib/i18n/index.ts`:
   ```typescript
   import de from './translations/de.json';
   
   export const languages = {
     // ... existing languages
     de: { name: 'German', nativeName: 'Deutsch', translations: de },
   } as const;
   ```

4. Done! The new language will appear in the language switcher automatically.

## 🖨️ 3D Printing Recommendations

- **Material**: PETG (waterproof) or PLA
- **Layer Height**: 0.2mm
- **Infill**: 15-20%
- **Wall Thickness**: 3-4mm recommended

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💜 Acknowledgments

- Built for the knitting community
- Powered by [OpenSCAD](https://openscad.org/)
- Inspired by the need for affordable, custom sock blockers

---

Made with 🧶 for knitters everywhere
