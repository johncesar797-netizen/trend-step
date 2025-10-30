import React, { useEffect, useRef, useState } from "react";
import "./Product.css";

const images = import.meta.glob("../assets/*.png", { eager: true, import: "default" });
const imageMap = {};
for (const path in images) {
  const filename = path.split("/").pop();
  imageMap[filename] = images[path];
}
const getImage = (filename) => imageMap[filename] || imageMap["eng1.png"] || "";

function randomPrice(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function randomStockForSome(index) {
  return index % 7 === 0 ? Math.floor(Math.random() * 5) : undefined;
}

const generateProducts = (prefix, count, category, description) =>
  Array.from({ length: count }, (_, i) => {
    const filename = `${prefix}${i + 1}.png`;
    const stock = randomStockForSome(i);
    return {
      id: `${prefix}-${i + 1}`,
      src: getImage(filename),
      category,
      description,
      price: ["luxury", "nike", "adidas", "spikes", "running"].includes(category)
        ? randomPrice(2000, 8000)
        : randomPrice(700, 2000),
      ...(stock !== undefined && { stock }),
    };
  });

const productData = {
  men: {
    formal: generateProducts("fs", 20, "formal", "Refined formal shoes perfect for office or events."),
    casual: generateProducts("cs", 20, "casual", "Men’s casual shoes designed for everyday comfort."),
    spikes: generateProducts("spikes", 20, "spikes", "Track-ready spike shoes with maximum grip."),
    nike: generateProducts("nike", 20, "nike", "Nike shoes engineered for speed and durability."),
    luxury: generateProducts("luxury", 20, "luxury", "Exclusive luxury shoes for premium fashion."),
    adidas: generateProducts("adidas", 20, "adidas", "Adidas sports shoes built for performance."),
  },
  women: {
    formal: generateProducts("fw", 20, "womenFormal", "Elegant formal shoes crafted for women."),
    casual: generateProducts("women", 25, "womenCasual", "Casual and chic shoes for any outfit."),
    running: generateProducts("wr", 20, "running", "Women’s running shoes built for endurance."),
  },
  kids: generateProducts("kids", 25, "kids", "Fun and durable shoes designed for kids."),
};

const menSubCategories = ["all", "casual", "formal", "spikes", "nike", "luxury", "adidas"];
const womenSubCategories = ["all", "casual", "formal", "running"];

const Product = ({ addToCart }) => {
  const [mainCategory, setMainCategory] = useState("all");
  const [subCategory, setSubCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [step, setStep] = useState(0);
  const [size, setSize] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [onlineOption, setOnlineOption] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    house: "",
    road: "",
    address: "",
    city: "",
    state: "",
  });
  const [error, setError] = useState("");
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);
  const confettiRef = useRef(null);

  useEffect(() => {
    if (orderConfirmed) startConfetti();
  }, [orderConfirmed]);

  const startConfetti = () => {
    const canvas = confettiRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 300 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 8 + 4,
      h: Math.random() * 14 + 6,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
      speed: Math.random() * 3 + 2,
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.w, p.h);
        p.y += p.speed;
        if (p.y > canvas.height) p.y = -20;
      });
      requestAnimationFrame(draw);
    }
    draw();
    setTimeout(() => ctx.clearRect(0, 0, canvas.width, canvas.height), 6000);
  };

  const handleMainCategoryClick = (cat) => {
    setMainCategory(cat);
    setSubCategory("all");
  };
  const handleSubCategoryClick = (sub) => setSubCategory(sub);

  const getFilteredProducts = () => {
    if (mainCategory === "all")
      return [
        ...Object.values(productData.men).flat(),
        ...Object.values(productData.women).flat(),
        ...productData.kids,
      ];
    if (mainCategory === "men")
      return subCategory === "all"
        ? Object.values(productData.men).flat()
        : productData.men[subCategory];
    if (mainCategory === "women")
      return subCategory === "all"
        ? Object.values(productData.women).flat()
        : productData.women[subCategory];
    if (mainCategory === "kids") return productData.kids;
  };
  const products = getFilteredProducts();

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setStep(1);
    setError("");
    setSize("");
    setPaymentMethod("");
    setOnlineOption("");
    setOrderConfirmed(false);
  };

  const handleNext = () => {
    if (step === 1 && !size) return setError("Please select a size");
    if (step === 2 && !paymentMethod)
      return setError("Please select a payment method");
    if (paymentMethod === "Online" && !onlineOption)
      return setError("Please choose an online payment option");
    if (step === 3) {
      const { name, contact, city, state, house, road, address } = formData;
      if (!name || !contact || !city || !state || !house || !road || !address)
        return setError("Please fill all fields");
      setOrderConfirmed(true);
    }
    setError("");
    setStep(step + 1);
  };

  const handleReviewSubmit = () => {
    if (!reviewName || !reviewText || rating === 0) {
      alert("Please complete all fields before submitting your review.");
      return;
    }
    const newReview = { name: reviewName, rating, text: reviewText };
    setReviews([...reviews, newReview]);
    setReviewName("");
    setReviewText("");
    setRating(0);
    alert("Thank you for your feedback!");
  };

  return (
    <div className="product-page">
      <canvas ref={confettiRef} className="confetti" />

      <div className="product-area">
        {step === 0 && (
          <>
            <div className="shop-header">
              <h2>Shop Now</h2>
              <div className="categories">
                {["all", "men", "women", "kids"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleMainCategoryClick(cat)}
                    className={mainCategory === cat ? "active" : ""}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>

              {(mainCategory === "men" || mainCategory === "women") && (
                <div className="categories" style={{ marginTop: "10px" }}>
                  {(mainCategory === "men" ? menSubCategories : womenSubCategories).map((sub) => (
                    <button
                      key={sub}
                      onClick={() => handleSubCategoryClick(sub)}
                      className={subCategory === sub ? "active" : ""}
                    >
                      {sub.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <img src={product.src} alt={product.category} />
                  <p>{product.description}</p>
                  <p className="price-tag">₹{product.price}</p>
                  <div className="button-group">
                    <button onClick={() => addToCart(product)}>Add to Cart</button>
                    <button onClick={() => handleBuyNow(product)}>Buy Now</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <div className="buy-page">
            <h3>Select Size</h3>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Select Size</option>
              {[6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button onClick={handleNext}>Next</button>
          </div>
        )}

        {/* ===== PAYMENT PAGE ===== */}
        {step === 2 && (
          <div className="payment-page">
            <h3>Select Payment Method</h3>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <div className="payment-options">
              <button
                className={paymentMethod === "COD" ? "active" : ""}
                onClick={() => {
                  setPaymentMethod("COD");
                  setOnlineOption("");
                }}
              >
                Cash on Delivery
              </button>
              <button
                className={paymentMethod === "Online" ? "active" : ""}
                onClick={() => setPaymentMethod("Online")}
              >
                Online Payment
              </button>
            </div>
            {paymentMethod === "Online" && (
              <div className="online-options">
                <h4>Choose a payment app:</h4>
                {["Paytm", "Google Pay", "PhonePe"].map((opt) => (
                  <button
                    key={opt}
                    className={onlineOption === opt ? "active" : ""}
                    onClick={() => setOnlineOption(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
            <button onClick={handleNext}>Next</button>
          </div>
        )}

        {/* ===== DELIVERY PAGE (VERTICAL, NO SCROLL BUTTON) ===== */}
        {step === 3 && (
          <div className="delivery-page" style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
            <h3>Enter Delivery Details</h3>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {Object.keys(formData).map((key) => (
              <input
                key={key}
                placeholder={key.toUpperCase()}
                value={formData[key]}
                onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                style={{ width: "80%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
              />
            ))}
            <button onClick={handleNext}>Confirm Order</button>
          </div>
        )}

        {/* ===== CONFIRMATION ===== */}
        {orderConfirmed && step === 4 && (
          <div className="confirmation-page">
            <h2>🎉 Order Confirmed!</h2>
            <button onClick={() => setStep(5)} className="review-btn">Leave a Review</button>
          </div>
        )}

        {/* ===== REVIEW PAGE (CLEAN + UNIQUE DESIGN) ===== */}
        {step === 5 && (
          <div className="review-page" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" }}>
            <h3>Leave a Review</h3>

            <div style={{ width: "80%", display: "flex", flexDirection: "column", gap: "10px" }}>
              <label style={{ fontWeight: "bold" }}>Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
              />

              <label style={{ fontWeight: "bold", marginTop: "10px" }}>Write a Review</label>
              <textarea
                placeholder="Share your experience..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                rows={4}
                style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
              />
            </div>

            <div className="rating" style={{ marginTop: "10px" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  style={{
                    color: star <= rating ? "gold" : "gray",
                    cursor: "pointer",
                    fontSize: "22px",
                  }}
                >
                  ★
                </span>
              ))}
            </div>

            <button
              onClick={handleReviewSubmit}
              style={{
                background: "linear-gradient(90deg, #ff7b00, #ffbb00)",
                color: "white",
                padding: "10px 25px",
                borderRadius: "20px",
                fontWeight: "bold",
                border: "none",
                cursor: "pointer",
                marginTop: "15px",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            >
              Submit Review
            </button>

            <div className="reviews" style={{ width: "80%", marginTop: "20px" }}>
              {reviews.map((r, i) => (
                <div
                  key={i}
                  style={{
                    background: "#f9f9f9",
                    padding: "10px",
                    borderRadius: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <strong>{r.name}</strong> ({r.rating}★)
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
