# Bazaar Row - Multi-Vendor Marketplace
Plain HTML, CSS and JavaScript. Open `index.html` in a browser.

- `index.html` - page shell, animated background, theme picker, cart drawer
- `css/style.css` - five switchable themes (Aurora, Midnight, Ocean, Sunset, Clean) built on CSS variables
- `js/data.js` - vendors, brands, products, photo IDs and reviews. Edit here to add products
- `js/app.js` - hash routing, filters (search, category, brand, price, sort), cart, checkout validation, theme picker

Pages: #home, #products, #product/ID, #vendors, #vendor/ID, #checkout, #order.

## Notes
- Photos are Unsplash images of each product type. If one fails to load, the emoji for that product is shown instead.
- Each product has a "Find this product online" link (a Takealot search for the exact product) and a "Visit brand" link to the official brand site.
- Prices, stock, ratings and reviews are sample data for a demo. Brand names belong to their owners.

## Adding a product
Add a line to `PRODUCTS` in `js/data.js`:
`P(id, vendorId, "photoKey", "emoji", "Brand", "Product name", "Category", price, stock, rating, popularity, "Description", {Spec:"value"})`
The photo keys are listed in `IMG` at the top of the file. Add new brands to `BRANDS` with their website so the "Visit brand" button appears.
