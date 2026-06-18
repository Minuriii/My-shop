/* =========================================
   PRODUCT DATA
   This is our "database" of products. In a real
   store this would come from a server, but for
   this sample we just keep it as a list (array)
   right here in the code.

   Each product is an object with:
   - id: a unique number used to identify it
   - name: product title
   - description: short text shown to the shopper
   - price: cost in dollars (a number, not a string)
   - emoji: stands in for a product photo
   - color: background color behind the emoji
========================================= */
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Over-ear wireless headphones with noise cancellation and a 30-hour battery life.",
    price: 79.99,
    image: "images/Headphones.webp", /* Look inside the local images folder */
    color: "#2563EB"
  },
  {
    id: 2,
    name: "Canvas Backpack",
    description: "Durable canvas backpack with a padded laptop sleeve, great for daily commutes.",
    price: 49.50,
    image: "images/Backpack.webp",
    color: "#16A34A"
  },
  {
    id: 3,
    name: "Smart Watch",
    description: "Fitness-tracking smartwatch with heart-rate monitor and up to 7 days of battery.",
    price: 129.00,
    image: "images/Smartwatch.WebP",
    color: "#DB2777"
  },
  {
    id: 4,
    name: "Running Sneakers",
    description: "Lightweight running shoes with breathable mesh and a cushioned sole.",
    price: 89.00,
    image: "images/Sneakers.webp",
    color: "#EA580C"
  },
  {
    id: 5,
    name: "Polarized Sunglasses",
    description: "UV-protected polarized sunglasses with a classic matte frame.",
    price: 34.99,
    image: "images/Sunglasses.webp",
    color: "#7C3AED"
  },
  {
    id: 6,
    name: "Digital Camera",
    description: "Compact digital camera with a 20MP sensor and 4K video recording.",
    price: 249.00,
    image: "images/Camera.jpg",
    color: "#0D9488"
  }
];