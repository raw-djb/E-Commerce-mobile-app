# Lumière – Mobile E-Commerce App

## About

Lumière is a mobile e-commerce application for a sleepwear store, developed using React Native and Expo.

It is the mobile version of the Lumière online store developed in previous practical labs.

## Technologies

- React Native
- Expo
- JavaScript
- Expo Router
- Context API
- AsyncStorage
- Fetch API

## Features

- User login and registration
- Browse and search products
- Filter products by category
- Sort products by price and popularity
- View product details
- Add products to the wishlist
- Shopping cart with quantity management
- Checkout and order placement
- View order history

## Project Structure

```text
app/          Application screens and navigation
components/   Reusable UI components
constants/    Configuration and styles
context/      Global application state
data/         Product images and local data
assets/       Application assets
services/     API requests
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
cd E-Commerce-mobile-app
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure the API**

The application connects to a separate Lumière Express API.

Update `constants/config.js` with your backend address:

```javascript
export const API = 'http://YOUR_PC_IP:3000/api'
```

The backend is maintained separately and is not included in this repository.

**4. Start the application**

```bash
npx expo start
```

Scan the QR code using Expo Go on your phone.

## Notes

- The backend must be running for authentication, product loading, and order placement.
- The mobile application and backend are maintained as separate projects.
- For physical devices, the phone and computer must be connected to the same Wi-Fi network.

## Screenshots
Capture Sign in, Products, Product details and Cart into a `screenshots/` folder.
