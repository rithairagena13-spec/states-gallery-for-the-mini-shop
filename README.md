
@'
# States Gallery – Week 9 Day 2

A React mini-shop demonstrating professional loading, refreshing, error, and empty-state patterns.

## Features

- Product catalogue powered by DummyJSON API.
- Reversed product display order.
- Product search and category filtering.
- Product details modal with loading skeleton.
- Product grid skeletons.
- Delayed loading indicator.
- Refreshing state that preserves existing products.
- Friendly error messages with retry.
- Application-level Error Boundary.
- Isolated Reviews Error Boundary.
- Empty cart, no search results, and completed orders states.
- Accessible status announcements using aria-live.

## Technologies

- React
- Vite
- JavaScript
- Tailwind CSS
- React Error Boundary
- Lucide React
- DummyJSON API

## Getting Started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run ESLint:

```bash
npm run lint
```

## Screenshots

### Loading State
![Loading](screenshots/loading.png)

### Successful Products
![Success](screenshots/success.png)

### Refreshing Products
![Refreshing](screenshots/refreshing.png)

### Offline Error
![Offline](screenshots/offline.png)

### Empty States
![Empty States](screenshots/empty-states.png)

### No Search Results
![No Results](screenshots/no-results.png)

## Error Boundary Testing

The Reviews widget includes a checkbox that intentionally triggers a rendering error. Its isolated Error Boundary displays a fallback while the rest of the application remains available.

The application-level Error Boundary provides a separate fallback for unexpected application errors.

## API Error Testing

The application was tested with:
- Offline browser network mode.
- HTTP 500 server response.

## Axios vs Fetch Reflection

Fetch is built into JavaScript, so it does not require an additional dependency. It provides a straightforward way to make HTTP requests, but response status checks must be handled manually.

Axios provides automatic JSON response handling, convenient request and response interceptors, and more structured error handling. It also supports request cancellation.

For this assignment, Fetch was sufficient because the application uses a small API service layer with straightforward requests. Axios would be particularly useful in larger applications requiring shared request configuration, interceptors, and consistent error handling.

## Project Structure

```text
src/
├── api/
│   └── products.js
├── components/
│   ├── AppErrorFallback.jsx
│   ├── EmptyState.jsx
│   ├── ErrorState.jsx
│   ├── ProductCard.jsx
│   ├── ProductCardSkeleton.jsx
│   ├── ProductDetails.jsx
│   ├── ProductDetailsSkeleton.jsx
│   ├── ProductGridSkeleton.jsx
│   ├── Reviews.jsx
│   └── ReviewsErrorFallback.jsx
├── hooks/
│   ├── useDelayedFlag.js
│   └── useProducts.js
├── App.jsx
├── index.css
└── main.jsx

screenshots/
STATES.md
README.md
```

## Author

Week 9 – Day 2 Class Assignment
'@ | Set-Content README.md
