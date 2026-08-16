# 🍰 The Pastry House — Artisan Bakery & Pâtisserie

> *Beautifully baked. Made to be remembered.*

A modern, high-converting luxury bakery web application blending French pâtisserie craftsmanship with Seoul minimalist cake aesthetics. Built with **React 19**, **TypeScript**, **Tailwind CSS**, **Motion**, **Express**, and **Google Gemini AI**.

---

## ✨ Features

- **🌸 Korean Minimalist Cake Collection**: Curated Seoul-style cake catalog with filter tabs, flavor profiles, allergen badges, custom size selectors, and rich detail dialogs.
- **🎨 Interactive Custom Cake Builder**: Real-time multi-step customizer allowing customers to choose cake bases, cream flavors, toppings, custom piped lettering, and event themes with live price calculations.
- **📱 Instant WhatsApp Ordering & Inquiry**: Seamless WhatsApp order integration with automated pre-filled message formatting for effortless customer checkouts.
- **🎵 Ambient Instrumental Café Soundscape**:
  - Built-in multi-layered procedural café suite (warm acoustic piano, acoustic guitar, upright bass, glockenspiel accents, brushed percussion).
  - Integrated **Google Gemini Lyria AI** prompt engine for generating custom bakery ambient audio tracks on-demand.
- **💬 Community Testimonials & Instagram Showcase**: Real customer reviews with star ratings, filterable customer highlights, and Instagram gallery integration.
- **✨ Fluid Micro-Interactions**: Smooth animations powered by `motion/react`, entrance transitions, floating action button with pulse animation, and mobile-first responsive layout.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Motion (`motion/react`), Lucide React icons
- **Backend / API**: Express 4, Node.js, `tsx`, `esbuild`
- **AI & Music**: `@google/genai` (Google Gemini API & Lyria Music Generation)
- **Build Tool**: Vite 6

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18.0 or higher recommended)
- `npm`, `yarn`, `pnpm`, or `bun`

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/the-pastry-house.git
cd the-pastry-house
```

### 2. Install Dependencies

```bash
npm install
```

*(or `yarn install` / `pnpm install` / `bun install`)*

### 3. Configure Environment Variables

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Open `.env` and set your configuration (optional for local browsing; required for AI Music Generation):

```env
# Optional: Required if using AI custom music generation with Gemini Lyria
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Note**: The core bakery catalog, custom cake builder, cart, and procedural ambient music synthesizer work out-of-the-box even without an API key!

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Express + Vite development server on port 3000 |
| `npm run build` | Builds the client static assets and bundles the server with `esbuild` |
| `npm start` | Runs the compiled production server (`node dist/server.cjs`) |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Cleans previous build artifacts in `dist/` |

---

## 📂 Project Structure

```text
the-pastry-house/
├── assets/                  # Static media assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AmbientMusicPlayer.tsx   # Procedural & Gemini Lyria music player
│   │   ├── CakeCustomizer.tsx       # Interactive step-by-step cake builder
│   │   ├── FloatingWhatsApp.tsx     # Animated floating WhatsApp button
│   │   ├── Header.tsx               # Navigation bar & quick links
│   │   ├── Hero.tsx                 # Hero section with CTA
│   │   ├── KoreanCakeCollection.tsx # Seoul-inspired cake gallery & filter
│   │   ├── OrderModal.tsx           # Order placement dialog
│   │   ├── ProductDetailModal.tsx   # Detailed cake modal view
│   │   ├── Testimonials.tsx         # Customer reviews & ratings
│   │   └── ...                      # Additional feature components
│   ├── types.ts             # TypeScript interfaces and data models
│   ├── data.ts              # Menu and product dataset
│   ├── App.tsx              # Main layout and view assembly
│   ├── main.tsx             # Application DOM entry point
│   └── index.css            # Tailwind CSS root styling
├── server.ts                # Express backend API & Vite integration
├── package.json             # Dependencies and build scripts
├── tsconfig.json            # TypeScript compiler configuration
├── vite.config.ts           # Vite configuration
├── metadata.json            # AI Studio configuration
├── .env.example             # Environment variable declarations
└── README.md                # Project documentation
```

---

## 🌐 Deploying to Production

You can deploy this app to **Vercel**, **Render**, **Railway**, **Google Cloud Run**, or any Node.js hosting platform:

```bash
npm run build
npm start
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
