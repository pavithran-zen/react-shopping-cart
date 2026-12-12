// import React, { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// const Product = () => {
//   const { addToCart } = useContext(CartContext);

//   const products = [
//     { id: 1, name: "Laptop", price: 60000 },
//     { id: 2, name: "Smartphone", price: 25000 },
//     { id: 3, name: "Headphones", price: 3000 },
//     { id: 4, name: "Keyboard", price: 1500 },
//     { id: 5, name: "Mouse", price: 800 },
//     { id: 6, name: "Smartwatch", price: 5000 },
//     { id: 7, name: "Monitor", price: 12000 },
//     { id: 8, name: "Tablet", price: 20000 },
//     { id: 9, name: "Speaker", price: 3500 },
//     { id: 10, name: "Pendrive", price: 600 }
//   ];

//   return (
//     <div>
//       <h2>Products</h2>

//       {products.map((product) => (
//         <div key={product.id} style={{ marginBottom: "20px" }}>
//           <h3>{product.name}</h3>
//           <p>Price: ₹{product.price}</p>
//           <button onClick={() => addToCart(product)}>Add to Cart</button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Product;





import React, { useState, useEffect, useContext } from "react";
import { useOutletContext } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Product = () => {
  const { addToCart } = useContext(CartContext);
  const { search, setSearch } = useOutletContext();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("");

  const categoryCards = [
    { name: "Smartphones", slug: "smartphones", icon: "📱" },
    { name: "Laptops", slug: "laptops", icon: "💻" },
    { name: "Fragrances", slug: "fragrances", icon: "🌸" },
    { name: "Skincare", slug: "skin-care", icon: "🧴" },
    { name: "Furniture", slug: "furniture", icon: "🛋️" },
    { name: "Home Decoration", slug: "home-decoration", icon: "🏠" }
  ];

  // Fetch products
  useEffect(() => {
    setLoading(true);

    let url = "https://dummyjson.com/products";

    if (search.trim()) {
      url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`;
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}`;
    }

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products || []);
      })
      .catch((error) => {
        console.log(error);
        setProducts([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [search, category]);

  // Fetch categories
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((error) => console.log(error));
  }, []);

  const handleCategory = (selectedCategory) => {
    setCategory(selectedCategory);
    setSearch("");
  };

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "low") return a.price - b.price;
    if (sortBy === "high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="home-page">

      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-label">
            YOUR ONE-STOP SHOPPING DESTINATION
          </span>

          <h1>
            Discover Amazing
            <br />
            Products & Deals
          </h1>

          <p>
            Find everything you love, from the latest technology
            to fashion and everyday essentials.
          </p>

          <a href="#products" className="hero-button">
            Shop Now →
          </a>
        </div>

        <div className="hero-emoji">🛍️</div>
      </section>

      {/* Shop by Category */}
      <section className="category-section">
        <div className="section-heading">
          <div>
            <h2>Shop by Category</h2>
            <p>Explore products from your favourite categories</p>
          </div>
        </div>

        <div className="category-grid">
          {categoryCards.map((item) => (
            <div
              className={`category-card ${
                category === item.slug ? "selected-category" : ""
              }`}
              key={item.slug}
              onClick={() => handleCategory(item.slug)}
            >
              <div className="category-icon">{item.icon}</div>
              <h3>{item.name}</h3>
              <span>Explore →</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="trending-section" id="products">
        <div className="section-heading">
          <div>
            <h2>Trending Products</h2>
            <p>Discover popular products picked for you</p>
          </div>

          {category && (
            <button
              className="clear-filter"
              onClick={() => handleCategory("")}
            >
              Clear Filter ✕
            </button>
          )}
        </div>

        {/* Search, Category and Sorting */}
        <div className="filter-section">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCategory("");
            }}
          />

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSearch("");
            }}
          >
            <option value="">All Categories</option>

            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>

        {/* Loading */}
        {loading && (
          <div className="loading-message">
            <h3>Loading amazing products...</h3>
          </div>
        )}

        {/* Product Grid */}
        <div className="product-grid">
          {!loading &&
            sortedProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image-container">
                  <span className="discount-badge">
                    {Math.round(product.discountPercentage)}% OFF
                  </span>

                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />
                </div>

                <h3>{product.title}</h3>
                <p>{product.description}</p>

                <div className="product-rating">
                  ⭐ {product.rating} / 5
                </div>

                <h2>₹{product.price}</h2>

                <button onClick={() => addToCart(product)}>
                  Add to Cart 🛒
                </button>
              </div>
            ))}
        </div>

        {!loading && products.length === 0 && (
          <div className="no-products">
            <h3>No products found!</h3>
            <p>Try searching for another product.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Product;
