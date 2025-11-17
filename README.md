# Static E-Commerce Website

A complete, minimalist e-commerce website built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies - just clean, modern code.

## Features

- **Product Browsing**: Grid layout with all products
- **Search & Filter**: Search by name/description and filter by category (Hoodies/T-Shirts)
- **Product Details**: Individual product pages with full details
- **Shopping Cart**: Add, update quantities, and remove items
- **Checkout**: Complete checkout form with order processing
- **Order Confirmation**: Order success page with order summary
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **LocalStorage**: Cart and orders stored in browser localStorage

## Project Structure

```
/project
   /css
      style.css
   /js
      products.js      # Product data array
      cart.js          # Cart functionality
      main.js          # Search, filter, navigation
   /images
      (product images)
   index.html
   product.html
   cart.html
   checkout.html
   order-success.html
   about.html
   contact.html
```

## Getting Started

1. **Clone or download** this project
2. **Add product images** to the `/images` folder:
   - hoodie1.jpg, hoodie2.jpg, etc.
   - tshirt1.jpg, tshirt2.jpg, etc.
   - Or update image paths in `js/products.js` to match your images

3. **Open `index.html`** in your web browser
   - You can use a local server (recommended) or open directly
   - For local server: `python -m http.server` or use Live Server extension

## How to Use

### For Customers

1. **Browse Products**: View all products on the homepage
2. **Search/Filter**: Use the search bar or category filter to find products
3. **View Details**: Click "View Details" or product image to see full product info
4. **Add to Cart**: Click "Add to Cart" button on any product
5. **View Cart**: Click "Cart" in the header to see your items
6. **Update Cart**: Change quantities or remove items in the cart
7. **Checkout**: Fill out the checkout form and place your order
8. **Order Confirmation**: View your order summary on the success page

### Product Data

Products are stored in `js/products.js` as an array. Each product has:
- `id`: Unique identifier
- `name`: Product name
- `price`: Product price (number)
- `category`: "hoodie" or "tshirt"
- `description`: Product description
- `image`: Path to product image

### Cart Functionality

- Cart is stored in browser localStorage
- Persists across page refreshes
- Cart count updates automatically in header
- Items can be added, updated, or removed

### Order Management

- Orders are saved to localStorage
- Order history can be viewed (stored in browser)
- Cart is cleared after successful order

## Customization

### Adding Products

Edit `js/products.js` and add new product objects to the array:

```javascript
{
    id: 13,
    name: "New Product",
    price: 29.99,
    category: "tshirt",
    description: "Product description here",
    image: "images/newproduct.jpg"
}
```

### Styling

All styles are in `css/style.css`. The design uses:
- Modern color scheme (blues, grays, greens)
- Responsive grid layout
- Smooth transitions and hover effects
- Clean, minimalist aesthetic

### Colors

Main colors used:
- Primary: `#3498db` (Blue)
- Success: `#27ae60` (Green)
- Danger: `#e74c3c` (Red)
- Dark: `#2c3e50` (Dark Blue)
- Light: `#f8f9fa` (Light Gray)

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Notes

- **No Backend**: This is a static website. No server-side processing
- **LocalStorage**: Data persists in browser only (cleared if browser data is cleared)
- **Images**: Add your own product images or use placeholders
- **No Payment**: This is a demo site - no actual payment processing

## Features Implemented

✅ Product grid with images  
✅ Search functionality  
✅ Category filtering  
✅ Product detail pages  
✅ Shopping cart (add/update/remove)  
✅ Checkout form  
✅ Order confirmation  
✅ Responsive design  
✅ Clean, modern UI  
✅ LocalStorage persistence  

## License

Free to use for personal or commercial projects.

