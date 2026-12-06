# Lavish 🌸

**Team Lavender — BU-SEN 313 (Mobile Application Design)**
A boutique e-commerce app built with React Native (Expo). Buyers shop, sellers publish products — all offline, all demo data, no backend needed.

---

## ✨ Features (v2 — 16 products, rotating hero carousel, entrance animations & sliding transitions)

**Onboarding & Auth**
- Branded splash screen → demo login (any details work)
- Onboarding question: *"Are you a Buyer or a Seller?"* → each role gets a different UI
- Switch roles anytime (Profile → Switch to Seller mode / Dashboard → Switch to Buyer mode)

**Buyer experience**
- Home: greeting, search bar, category chips, rotating hero carousel, 2-column product grid with press feedback
- Product details: big photo, description, quantity picker, add to bag
- Favorites tab (heart any product)
- Bag: change quantities, remove items, subtotal + delivery + total
- Checkout: name / phone / address form with validation, payment method choice (demo)
- Order success screen with order number
- Profile: account info, stats, order history, logout

**Seller experience**
- Dashboard: products listed, orders received, revenue, items sold + recent orders
- Add Product: name, price (₦), category chips, description, photo picker
- My Products: list + delete (with confirmation)
- Anything a seller publishes appears instantly in the Buyer shop (top of the grid, tagged "New")

---

## 🎨 Design system

| Token | Value | Use |
|---|---|---|
| Cream | `#FAF6F1` | page background |
| Lavender | `#7C6AA6` | primary buttons, active chips, icons |
| Deep lavender | `#5A4E80` | prices, accents |
| Soft lavender | `#EFEAF7` | chips, tags, fills |
| Taupe | `#B3A18C` | secondary accent |
| Charcoal | `#2D2A24` | text |

Fonts: **Playfair Display** (serif headings) + **Poppins** (body) — both bundled, works offline.

---

## 🚀 Run it (Windows)

1. Install **Node.js LTS 22.13 or newer** from https://nodejs.org (the "22.x Jod" LTS line). 
   ⚠️ Expo SDK 58 requires Node 22.13+ / 24.3+ / 26+ — Node 18 will NOT work, and odd-numbered versions (23, 25) are unsupported. Check with `node -v`.
2. Extract the zip, open the folder in VS Code.
3. Open the terminal (CMD) inside the folder and run:
   ```
   npm install
   ```
   (first time only — takes a few minutes)
4. Update **Expo Go** on your phone from the Play Store (so the SDK matches).
5. Start the app:
   ```
   npx expo start
   ```
6. Scan the QR code with **Expo Go** (Android) — phone and PC must be on the same Wi-Fi.
   - No shared Wi-Fi? Run `npx expo start --tunnel` instead (may ask you to create a free Expo account).

---

## 📁 Project structure

```
lavish/
├── App.js                    ← app entry: fonts + providers + navigation
├── app.json                  ← app name, icon, splash config
├── assets/
│   ├── icon.png              ← app icon (lavender monogram)
│   └── images/
│       ├── hero.jpg          ← home banner carousel (1 of 3)
│       ├── banner2.jpg       ← home banner carousel (2 of 3)
│       ├── banner3.jpg       ← home banner carousel (3 of 3)
│       └── products/         ← 16 bundled product photos
└── src/
    ├── theme.js              ← colors + fonts (the design system)
    ├── utils.js              ← Naira formatting, delivery fee
    ├── data/
    │   ├── products.js       ← the 16 seed products ("database")
    │   └── productImages.js  ← photo gallery sellers pick from
    ├── context/
    │   ├── UserContext.js    ← login, role, orders
    │   ├── ProductsContext.js← product list + favorites
    │   └── CartContext.js    ← the bag
    ├── components/           ← ProductCard, PrimaryButton, QtyStepper, EmptyState
    ├── navigation/
    │   ├── RootNavigator.js  ← decides Splash/Login/RoleSelect/Buyer/Seller
    │   ├── BuyerNavigator.js ← Home · Favorites · Bag · Profile tabs
    │   └── SellerNavigator.js← Dashboard · Add · Products tabs
    └── screens/
        ├── SplashScreen.js / LoginScreen.js / RoleSelectScreen.js
        ├── buyer/            ← Home, ProductDetails, Cart, Checkout, OrderSuccess, Favorites, Profile
        └── seller/           ← Dashboard, AddProduct, SellerProducts
```

---

## 🎤 Presentation demo flow (suggested)

1. Splash → Login (type anything) → **role onboarding** → pick **Seller**.
2. Dashboard (show the stats) → **Add Product** → publish e.g. "Vintage Denim Jacket".
3. Switch to **Buyer mode** → scroll Home → the new product is right at the top with a "New" tag. 🤯
4. Open a product → add to bag → tweak quantity → **Checkout** → place order → success screen.
5. Switch back to **Seller mode** → the dashboard now shows the order, revenue updated.
6. Finish on Profile (order history) or Favorites.

---

## 👥 Team Lavender — who did what (documentation split)

| # | Module | What it covers |
|---|---|---|
| 1 | Project setup & navigation | Expo project, folder structure, App.js, React Navigation (stack + tabs) |
| 2 | Login & onboarding | Splash, Login, Buyer/Seller role selection, UserContext |
| 3 | Product browsing | Home, search, categories, product data, Product Details, Favorites |
| 4 | Cart & checkout | CartContext, Bag screen, checkout form & validation, order success, order history |
| 5 | Seller module | Dashboard, Add Product, My Products, publishing to the buyer shop |
| 6 | UI/UX & branding | Design system, fonts, product photos, app icon, README & documentation |

---

## 🛠 Troubleshooting

- **"Project is incompatible with this version of Expo Go"** → update Expo Go on your phone, and make sure the project SDK matches (this project: SDK 58).
- **QR code won't load / network error** → use `npx expo start --tunnel`.
- **Fonts or images missing** → run `npm install` again inside the project folder.
- **Change the app name later** → edit `app.json` (`"name"`), the Login/Splash screen text, and `README.md`.
