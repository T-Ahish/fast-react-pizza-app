# Fast React Pizza

Fast React Pizza is a React + Vite pizza ordering demo built with modern front-end tooling. It showcases menu browsing, cart state management, order placement, address lookup, and priority order handling.

## 🚀 Project Overview

Fast React Pizza provides a complete ordering experience with:

- user onboarding and name collection
- a remote pizza menu loaded from an API
- add to cart, quantity updates, and item removal
- secure order creation with input validation
- optional priority orders with an extra fee
- geolocation-based address lookup
- order details and delivery tracking
- search by order number

## ✨ Key Features

### Menu

- Fetches pizza items from the `react-fast-pizza-api.jonas.io` API
- Displays pizza name, ingredients, price, and image
- Shows sold-out status for unavailable items
- Adds items to cart using Redux Toolkit state

### Shopping Cart

- Stores cart items in Redux state
- Updates quantities and total price dynamically
- Removes pizzas from the cart
- Keeps cart content available across navigation

### Order Flow

- Order form includes customer name, phone, and address
- Phone number validation prevents invalid submissions
- Users can fetch the delivery address using browser geolocation
- Priority orders apply a 20% surcharge
- After submission, the app redirects to the order details page

### Order Details

- Shows order ID, status, priority badge, and estimated delivery
- Displays itemized order contents with ingredient details
- Shows a price breakdown and total amount due
- Allows marking the order as priority when not already prioritized

### Search

- Header search accepts an order number
- Navigates directly to the matching order details page

## 🧩 Architecture

### Routing

Configured in `src/App.jsx` using `react-router`:

- `/` — Home page
- `/menu` — Pizza menu
- `/cart` — Shopping cart
- `/order/new` — New order form
- `/order/:id` — Order details page

### State Management

- `src/store.js` sets up Redux Toolkit store
- `src/features/cart/cartSlice.js` handles cart state
- `src/features/user/userSlice.js` handles user data and address lookup

### API Services

- `src/services/apiRestaurant.js` interacts with the pizza API
- `src/services/apiGeocoding.js` resolves geolocation into a readable address

## 📁 Important Files

- `src/App.jsx` — app routes
- `src/main.jsx` — React entry point and Redux provider
- `src/store.js` — Redux store configuration
- `src/features/menu/Menu.jsx` — menu page
- `src/features/menu/MenuItem.jsx` — menu item card
- `src/features/cart/Cart.jsx` — cart page
- `src/features/cart/CartItem.jsx` — cart item row
- `src/features/order/CreateOrder.jsx` — order placement form
- `src/features/order/Order.jsx` — order details page
- `src/features/order/OrderPriority.jsx` — priority action
- `src/features/order/OrderSearch.jsx` — order lookup
- `src/features/user/CreateUser.jsx` — user onboarding
- `src/features/user/userSlice.js` — user state logic
- `src/services/apiRestaurant.js` — pizza API calls
- `src/services/apiGeocoding.js` — reverse geocoding API call

## 🧪 Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open the Vite URL shown in the terminal.

## 📦 Available Scripts

- `npm run dev` — start development server
- `npm run build` — build production assets
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint checks

## 🛠️ Tech Stack

- React 19
- Vite
- React Router v7
- Redux Toolkit
- Tailwind CSS
- ESLint + Prettier

## 💡 Notes

- The app depends on the external API at `https://react-fast-pizza-api.jonas.io/api`
- Browser geolocation is used to autofill the delivery address
- Order lookup is performed by order ID navigation

## 🚧 Recommended Improvements

- Add persistent cart/session storage
- Improve API error and loading states
- Add authentication and user accounts
- Enhance responsive and mobile UI

Enjoy using Fast React Pizza! 🍕
