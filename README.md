# PROUDWEAR

Frontend-only Modern Brutalist fashion e-commerce application built with **React (JavaScript)**, **Tailwind CSS v3**, **Vite**, and **React Router**. All data is served via Promise-based mock services with zero backend dependencies.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Strict MVC Folder Mapping

```text
src/
├── models/                  # Model: domain constants, product normalizer, media helpers
│   ├── brand.js             # Single source of truth for BRAND_NAME ("PROUDWEAR") & categories
│   ├── media.js             # unsplashImg(url, width) helper & hero image URL
│   └── productModel.js      # Product model factory & price formatter
├── data/                    # Model: raw static catalog dataset
│   └── products.json        # 12 mock products (Outerwear, Tops, Bottoms, Accessories)
├── services/                # Model: async Promise-based mock data & auth/order services
│   ├── productService.js
│   └── authService.js
├── context/                 # Model: client state stores
│   ├── CartContext.jsx      # Persistent bag state (localStorage)
│   └── AuthContext.jsx      # Mock session state (localStorage)
├── controllers/             # Controller: custom hooks bridging Model and View
│   ├── useProductController.js
│   ├── useCartController.js
│   ├── useCheckoutController.js
│   └── useAuthController.js
└── views/                   # View: pure UI (only calls controller hooks; never imports services/ or data/)
    ├── components/          # TextureOverlay, HoverLink, NeonBadge, SplitHeadline, ProductImage, ProductCard, Navbar, Footer
    └── pages/               # HomePage, ProductsPage, ProductDetailPage, CartPage, CheckoutPage, LoginPage, RegisterPage, NotFoundPage
```

## Architectural Rules

- **Strict MVC boundary**: Files in `src/views/` never import from `src/services/`, `src/data/`, `src/models/`, or `src/context/`. All data and actions flow through the custom hooks in `src/controllers/`.
- **Design tokens**: All colors (`beige`, `ink`, `red`, `neon`, `brown`, `line`), typography (`Clash Grotesk`, `General Sans`, `mono`), and zero border-radius rules live in `tailwind.config.js` and `src/index.css`.
