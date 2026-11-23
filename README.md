# NOVA Products Explorer

NOVA is a simple product exploration web application built with React. It allows users to browse products, search for specific items, and explore different product categories.

## Features

- View products from DummyJSON API.
- Search for products by name.
- Filter products by category.
- Browse available product categories.
- Navigate between pages using React Router.
- Responsive user interface.

## Technologies Used

- React
- JavaScript
- Tailwind CSS
- React Router DOM
- Vite
- DummyJSON API

## Project Structure

```text
src/
├── api/
│   └── productApi.js
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── SearchBar.jsx
├── hooks/
│   └── useProducts.js
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   └── Categories.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Ruth19703/fetching-use-effect.git
```

2. Open the project folder:

```bash
cd fetching-use-effect
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

## API

This project uses the [DummyJSON API](https://dummyjson.com/products) to retrieve product information and categories.

