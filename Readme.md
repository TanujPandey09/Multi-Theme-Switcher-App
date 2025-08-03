
# 🖼️ Multi-Theme Switcher App

A modern React-based web application that demonstrates dynamic theming, structure alteration, and responsive design using TypeScript, Tailwind CSS, and the Context API.

---

## 🚀 Features

✅ Three completely unique themes:
- **✨ Theme 1 (Minimalist)** – Light UI, sans-serif font, simple layout  
- **🌙 Theme 2 (Dark Professional)** – Dark sidebar layout, bold serif font  
- **🎨 Theme 3 (Colorful Creative)** – Card-based layout, playful Google Font (`Pacifico`)  

✅ Core features:
- Persistent theme using `localStorage`
- Context API for global theme management
- Mobile-responsive across all pages
- Subtle animations for transitions
- Fake API integration (https://fakestoreapi.com/products)
- Secure and fully responsive layout
- Fully typed using TypeScript
- Uses `React Router v6` (Pages: Home, About, Contact)
- Styled using Tailwind CSS
- Built with Vite

---

## 📁 Folder Structure

```
src/
│
├── assets/                 # Static assets
├── components/             # Shared components (Header, Footer, ProductCard, etc.)
├── context/                # ThemeContext (manages currentTheme state)
├── hooks/                  # Custom hooks (useProducts.ts)
├── layouts/                # Theme-specific layout structures (for theme2 sidebar etc.)
├── pages/                  # Page routes: Home, About, Contact
├── types/                  # TypeScript type definitions
├── App.tsx                 # Main app logic with router
├── main.tsx                # Vite entry point
└── index.css               # Tailwind base styles
```

---

## 📦 Tech Stack

| Tech             | Usage                                      |
|------------------|---------------------------------------------|
| React + Vite     | Frontend & build tool                        |
| TypeScript       | Type safety                                 |
| Tailwind CSS     | Styling & responsive layout                 |
| React Router     | Page routing (Home, About, Contact)         |
| Context API      | Theme state management                      |
| localStorage     | Theme persistence                           |
| FakeStoreAPI     | Product data                                |
| Google Fonts     | `Pacifico` used in Theme 3                  |

---

## ⚙️ Installation

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/theme-switcher-app.git
cd theme-switcher-app
```

### 2. Install dependencies

```bash
npm install
# or
yarn
```

### 3. Run the development server

```bash
npm run dev
```

---

## 🛠 Build for production

```bash
npm run build
```

---

## 🌐 Pages & Navigation

| Route        | Description                     |
|--------------|---------------------------------|
| `/`          | Home – Hero, Features, Products |
| `/about`     | About – Mission, Story, Values  |
| `/contact`   | Contact – Placeholder content   |

All routes share theme and layout logic dynamically.

---

## 🌈 Theme Switching

Accessible via the dropdown menu in the header (mobile + desktop). On Theme 2, the layout transforms into a sidebar-based navigation. Transitions include:

- Background & font changes
- Layout structure transformation
- Font-family switch
- Component layout update
- Animations using Tailwind classes

---

## 🧠 Theme Management

Uses React Context API with a `ThemeProvider`:

- Persists theme using `localStorage`
- Applies styles dynamically through a utility `getThemeClasses()` pattern
- Full separation of logic per theme without repeating code

---

## 🔒 Security Considerations

- No external UI libraries (MUI, AntD) used
- Clean and semantic HTML
- Input-safe and component-isolated code
- No unsafe evals, scripts, or direct API mutations

---

## 📷 Preview

> <img width="1897" height="900" alt="image" src="https://github.com/user-attachments/assets/1f459fd5-abc1-4ac9-a5ff-e4f69c8af407" />
<img width="1858" height="842" alt="image" src="https://github.com/user-attachments/assets/fb9e0025-3af2-4b43-b077-8c04cebc889b" />
<img width="1897" height="827" alt="image" src="https://github.com/user-attachments/assets/fffcad75-cdf7-465c-914f-633a8a397647" />
<img width="1872" height="842" alt="image" src="https://github.com/user-attachments/assets/951219f3-8362-4e6c-8c8e-7daa694f01bc" /><img width="422" height="785" alt="image" src="https://github.com/user-attachments/assets/9445870f-dee8-42ba-8785-78eb0c332625" />
<img width="1906" height="912" alt="image" src="https://github.com/user-attachments/assets/a9bb0f2a-a9d9-4de7-93e0-2e04c4dceaa5" />





---

## 📎 Resources

- [Fake Store API](https://fakestoreapi.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router Docs](https://reactrouter.com/)
- [Vite](https://vitejs.dev/)
- [Google Fonts - Pacifico](https://fonts.google.com/specimen/Pacifico)

---

## 📄 License

This project is for demonstration purposes for Hipster Pte. Ltd.  
© 2025 – Built with ❤️ by Tanuj Pandey.
