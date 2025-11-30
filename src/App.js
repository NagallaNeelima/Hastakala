import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useLocation,
  useParams,
} from "react-router-dom";

/* ------------ Product Images (from src/assets/products) ------------- */

import bambooImg from "./assets/products/bamboo basket.jpg";
import dokraImg from "./assets/products/dokra.webp";
import handwovenImg from "./assets/products/handwoven.webp";
import kathakaliImg from "./assets/products/kathakali.jpg";
import leatherImg from "./assets/products/leather.jpg";
import masksImg from "./assets/products/masks.jpeg";
import neckImg from "./assets/products/neck.jpeg";
import patchworkImg from "./assets/products/patchwork.jpeg";
import terracottaImg from "./assets/products/terracotta.webp";
import warliImg from "./assets/products/warli.jpeg";

/* ------------ Helper ------------- */

const getDashboardPath = (role) => {
  if (role === "admin") return "/dashboard-admin";
  if (role === "artisan") return "/dashboard-artisan";
  if (role === "consultant") return "/dashboard-consultant";
  return "/dashboard-customer";
};

/* ------------ Navbar ------------- */

const Navbar = ({ currentUser, onLogout }) => {
  const dashPath = currentUser ? getDashboardPath(currentUser.role) : null;

  return (
    <nav className="nav">
      <Link to={currentUser ? "/home" : "/login"}>Hastakala</Link>
      <div>
        {currentUser ? (
          <>
            <Link to="/home">Home</Link>
            <Link to="/products">Products</Link>
            <Link to={dashPath}>Dashboard</Link>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

/* ------------ Home (after login) ------------- */

const Home = ({ currentUser }) => (
  <div className="hero">
    <h1>
      Welcome {currentUser?.username}! Explore <span>Tribal Handicrafts</span>.
    </h1>
    <p>
      Discover authentic, value-added tribal products directly from artisans.
      Your purchases support livelihoods and preserve cultural heritage.
    </p>
    <Link to="/products">
      <button className="btn-primary">View Products</button>
    </Link>
  </div>
);

/* ------------ Default Products (using your actual images) ------------- */

const defaultProducts = [
  {
    id: 1,
    name: "Warli Painting",
    description: "Hand-painted tribal Warli art on canvas.",
    price: 1500,
    artisan: "Tribal Artist Collective",
    image: warliImg,
  },
  {
    id: 2,
    name: "Bamboo Basket",
    description: "Eco-friendly hand-woven bamboo storage basket.",
    price: 750,
    artisan: "Bamboo Craft Group",
    image: bambooImg,
  },
  {
    id: 3,
    name: "Bead Necklace",
    description: "Colorful handmade bead necklace by tribal women.",
    price: 550,
    artisan: "Women Self Help Group",
    image: neckImg,
  },
  {
    id: 4,
    name: "Dokra Figurine",
    description: "Metal tribal sculpture created using Dokra technique.",
    price: 2100,
    artisan: "Bastar Tribal Cluster",
    image: dokraImg,
  },
  {
    id: 5,
    name: "Terracotta Pot",
    description: "Clay pot handcrafted and kiln-baked.",
    price: 650,
    artisan: "Kumhar Community",
    image: terracottaImg,
  },
  {
    id: 6,
    name: "Tribal Masks",
    description: "Decorative wooden masks inspired by tribal culture.",
    price: 1250,
    artisan: "Eastern Tribal Carvers",
    image: masksImg,
  },
  {
    id: 7,
    name: "Kathakali Wall Art",
    description: "Hand-painted Kathakali dance face art.",
    price: 1890,
    artisan: "Kerala Folk Artist Union",
    image: kathakaliImg,
  },
  {
    id: 8,
    name: "Patchwork Wall Hanging",
    description: "Vibrant eco-friendly fabric patchwork wall decor.",
    price: 980,
    artisan: "Women Rural Collective",
    image: patchworkImg,
  },
  {
    id: 9,
    name: "Handwoven Carpet",
    description: "Rug made using traditional tribal weaving.",
    price: 3490,
    artisan: "North Tribal Weavers",
    image: handwovenImg,
  },
  {
    id: 10,
    name: "Leather Handcrafted Bag",
    description: "Handmade leather bag with tribal-inspired pattern.",
    price: 1100,
    artisan: "Tribal Leather Guild",
    image: leatherImg,
  },
];

/* ------------ Products (customer portal with mock payment) ------------- */

/* ------------ Products (customer portal with payment) ------------- */

const Products = ({ currentUser }) => {
  const [products] = useState(defaultProducts);
  const [artisans, setArtisans] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [orderForm, setOrderForm] = useState({
    phone: "",
    address: "",
    qty: 1,
    paymentMethod: "",
    paymentDetails: "",
  });

  const [reviewText, setReviewText] = useState("");
  const [reportText, setReportText] = useState("");

  useEffect(() => {
    const storedArtisans = JSON.parse(localStorage.getItem("artisans")) || [];
    setArtisans(storedArtisans);
  }, []);

  const addToCart = (product) => {
    const existing = JSON.parse(localStorage.getItem("cart")) || [];
    existing.push(product);
    localStorage.setItem("cart", JSON.stringify(existing));
    alert("Added to cart!");
  };

  const openBuyForm = (product) => {
    if (!currentUser) {
      alert("Please login as a customer to buy products.");
      return;
    }
    if (currentUser.role !== "customer") {
      alert("Only customers can place orders.");
      return;
    }
    setSelectedProduct(product);
    // reset form each time
    setOrderForm({
      phone: "",
      address: "",
      qty: 1,
      paymentMethod: "",
      paymentDetails: "",
    });
  };

  const placeOrder = (e) => {
    e.preventDefault();

    if (!orderForm.phone.trim() || !orderForm.address.trim()) {
      alert("Phone number and address are required.");
      return;
    }
    if (!orderForm.paymentMethod) {
      alert("Please select a payment method.");
      return;
    }

    const qtyNum = Number(orderForm.qty) || 1;
    const total = selectedProduct.price * qtyNum;

    const newOrder = {
      id: Date.now(),
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      price: selectedProduct.price,
      qty: qtyNum,
      totalCost: total,
      phone: orderForm.phone,
      address: orderForm.address,
      customer: currentUser.username,
      artisan: selectedProduct.artisan,
      paymentMethod: orderForm.paymentMethod,
      paymentDetails: orderForm.paymentDetails,
      paymentStatus:
        orderForm.paymentMethod === "cod" ? "Cash on Delivery" : "Paid",
      status: "Pending",
      createdAt: new Date().toLocaleString(),
    };

    const existing = JSON.parse(localStorage.getItem("orders")) || [];
    existing.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(existing));
    alert("Order placed successfully!");
    setSelectedProduct(null);
  };

  const submitReview = (p) => {
    if (!currentUser || currentUser.role !== "customer") {
      alert("Only customers can add reviews.");
      return;
    }
    if (!reviewText.trim()) return;

    const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    const newReview = {
      id: Date.now(),
      productId: p.id,
      productName: p.name,
      customer: currentUser.username,
      text: reviewText,
      createdAt: new Date().toLocaleString(),
      status: "Pending consultant check",
    };
    reviews.push(newReview);
    localStorage.setItem("reviews", JSON.stringify(reviews));
    setReviewText("");
    alert("Review submitted! Consultant will check it.");
  };

  const submitReport = (p) => {
    if (!currentUser || currentUser.role !== "customer") {
      alert("Only customers can report products.");
      return;
    }
    if (!reportText.trim()) return;

    const reports = JSON.parse(localStorage.getItem("reports")) || [];
    reports.push({
      id: Date.now(),
      productId: p.id,
      productName: p.name,
      customer: currentUser.username,
      text: reportText,
      createdAt: new Date().toLocaleString(),
    });
    localStorage.setItem("reports", JSON.stringify(reports));
    setReportText("");
    alert("Report submitted to admin!");
  };

  const getReviews = (p) =>
    (JSON.parse(localStorage.getItem("reviews")) || []).filter(
      (r) => r.productId === p.id
    );

  return (
    <div>
      <h2>Tribal Handcrafted Items 🛍</h2>
      <div className="grid">
        {products.map((p) => {
          const profile = artisans.find((a) => a.name === p.artisan);
          const reviews = getReviews(p);

          return (
            <div key={p.id} className="card">
              <h3>{p.name}</h3>

              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  margin: "10px 0",
                }}
              />

              <p>{p.description}</p>
              <p>
                <strong>Artisan: </strong>
                <Link to={`/artisan/${encodeURIComponent(p.artisan)}`}>
                  {p.artisan}
                </Link>
                {profile && ` — ${profile.experience} yrs`}
              </p>

              <p className="price">₹{p.price}</p>

              <div style={{ display: "flex", gap: "8px" }}>
                <button className="btn-primary" onClick={() => addToCart(p)}>
                  Add to cart
                </button>
                <button
                  className="btn-primary"
                  style={{ background: "#0b5ed7" }}
                  onClick={() => openBuyForm(p)}
                >
                  Buy Now
                </button>
              </div>

              {/* REVIEWS LIST */}
              <h4 style={{ marginTop: "10px" }}>Reviews:</h4>
              {reviews.length === 0 ? (
                <p>No reviews yet.</p>
              ) : (
                reviews.map((r, i) => (
                  <p key={i}>
                    <strong>{r.customer}:</strong> {r.text}
                  </p>
                ))
              )}

              {/* Only CUSTOMERS can write reviews / reports */}
              {currentUser?.role === "customer" && (
                <>
                  <textarea
                    placeholder="Write review..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    style={{ width: "100%", marginTop: "6px" }}
                  />
                  <button
                    className="btn-primary"
                    style={{ marginTop: "6px" }}
                    onClick={() => submitReview(p)}
                  >
                    Submit review
                  </button>

                  <textarea
                    placeholder="Report issue (optional)"
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    style={{ width: "100%", marginTop: "6px" }}
                  />
                  <button
                    className="btn-primary"
                    style={{ marginTop: "6px", background: "red" }}
                    onClick={() => submitReport(p)}
                  >
                    Report Product
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* BUY NOW POPUP */}
      {selectedProduct && (
        <div className="auth-card" style={{ marginTop: "20px" }}>
          <h3>Buy {selectedProduct.name}</h3>
          <form onSubmit={placeOrder}>
            <input
              placeholder="Phone"
              value={orderForm.phone}
              onChange={(e) =>
                setOrderForm({ ...orderForm, phone: e.target.value })
              }
            />
            <textarea
              placeholder="Address"
              value={orderForm.address}
              onChange={(e) =>
                setOrderForm({ ...orderForm, address: e.target.value })
              }
              style={{ width: "100%", minHeight: "70px" }}
            />
            <input
              type="number"
              min="1"
              value={orderForm.qty}
              onChange={(e) =>
                setOrderForm({ ...orderForm, qty: e.target.value })
              }
            />

            {/* PAYMENT SECTION */}
            <label style={{ display: "block", marginTop: "10px" }}>
              Payment Method:
            </label>
            <select
              value={orderForm.paymentMethod}
              onChange={(e) =>
                setOrderForm({
                  ...orderForm,
                  paymentMethod: e.target.value,
                  paymentDetails: "",
                })
              }
              style={{ width: "100%", padding: "8px", marginTop: "4px" }}
            >
              <option value="">-- Select --</option>
              <option value="upi">UPI</option>
              <option value="card">Card</option>
              <option value="cod">Cash on Delivery</option>
            </select>

            {orderForm.paymentMethod === "upi" && (
              <input
                style={{ marginTop: "8px" }}
                placeholder="Enter UPI Id (e.g. name@upi)"
                value={orderForm.paymentDetails}
                onChange={(e) =>
                  setOrderForm({
                    ...orderForm,
                    paymentDetails: e.target.value,
                  })
                }
              />
            )}

            {orderForm.paymentMethod === "card" && (
              <input
                style={{ marginTop: "8px" }}
                placeholder="Enter last 4 digits of card"
                value={orderForm.paymentDetails}
                onChange={(e) =>
                  setOrderForm({
                    ...orderForm,
                    paymentDetails: e.target.value,
                  })
                }
              />
            )}

            <p style={{ marginTop: "10px" }}>
              Total Cost:{" "}
              <strong>
                ₹{selectedProduct.price * (Number(orderForm.qty) || 1)}
              </strong>
            </p>

            <button className="btn-primary">Confirm Order</button>
            <button
              type="button"
              className="btn-primary"
              style={{ background: "gray", marginLeft: "6px" }}
              onClick={() => setSelectedProduct(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

/* ------------ Login ------------- */

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.username || !form.password) {
      setError("Please enter both username and password.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(
      (u) => u.username === form.username && u.password === form.password
    );

    if (!found) {
      setError("Invalid username or password, or user not registered.");
    } else {
      localStorage.setItem("currentUser", JSON.stringify(found));
      onLogin(found);
      navigate("/home");
    }
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          name="username"
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
        />
        <button className="btn-primary">Login</button>
      </form>
    </div>
  );
};

/* ------------ Register with simple CAPTCHA ------------- */

const Register = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "customer",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const [captchaQuestion, setCaptchaQuestion] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState(null);
  const [captchaInput, setCaptchaInput] = useState("");

  const generateCaptcha = () => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    setCaptchaQuestion(`${a} + ${b} = ?`);
    setCaptchaAnswer(a + b);
    setCaptchaInput("");
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMsg("");
    setErr("");
  };

  const submit = (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (!form.username || !form.password) {
      setErr("Username and password are required.");
      return;
    }

    if (Number(captchaInput) !== captchaAnswer) {
      setErr("CAPTCHA incorrect. Try again.");
      generateCaptcha();
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.username === form.username)) {
      setErr("Username already taken.");
      return;
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));
    setMsg("Registration successful! You can login now.");
    setForm({ username: "", password: "", role: "customer" });
    generateCaptcha();
  };

  return (
    <div className="auth-card">
      <h2>Register</h2>
      {err && <div className="alert-error">{err}</div>}
      {msg && <div>{msg}</div>}
      <form onSubmit={submit}>
        <input
          placeholder="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="customer">Customer</option>
          <option value="artisan">Artisan</option>
          <option value="consultant">Cultural Consultant</option>
          <option value="admin">Admin</option>
        </select>

        <div style={{ marginTop: "8px", marginBottom: "8px" }}>
          <strong>Simple CAPTCHA:</strong> {captchaQuestion}
          <input
            placeholder="Enter answer"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            style={{ width: "100%", marginTop: "6px" }}
          />
        </div>

        <button className="btn-primary">Register</button>
      </form>
    </div>
  );
};

/* ------------ Protected wrapper ------------- */

const Protected = ({ currentUser, children }) =>
  !currentUser ? <Navigate to="/login" /> : children;

/* ------------ ADMIN Dashboard (with delete + chat) ------------- */

const DashboardAdmin = ({ currentUser }) => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [artisans, setArtisans] = useState([]);
  const [voiceIssues, setVoiceIssues] = useState([]);
  const [chats, setChats] = useState([]);
  const [selectedChatUser, setSelectedChatUser] = useState("");
  const [adminReply, setAdminReply] = useState("");

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    artisan: "",
  });
  const [newArtisan, setNewArtisan] = useState({
    name: "",
    craft: "",
    region: "",
    experience: "",
  });

  const users = JSON.parse(localStorage.getItem("users")) || [];

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);

    const storedProducts =
      JSON.parse(localStorage.getItem("products")) || defaultProducts;
    setProducts(storedProducts);

    const storedArtisans =
      JSON.parse(localStorage.getItem("artisans")) || [];
    setArtisans(storedArtisans);

    const storedIssues =
      JSON.parse(localStorage.getItem("voiceIssues")) || [];
    setVoiceIssues(storedIssues);

    const storedChats = JSON.parse(localStorage.getItem("chats")) || [];
    setChats(storedChats);
  }, []);

  const updateOrderStatus = (id, status) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status } : o
    );
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  const updateIssueStatus = (id, status) => {
    const updated = voiceIssues.map((v) =>
      v.id === id ? { ...v, status } : v
    );
    setVoiceIssues(updated);
    localStorage.setItem("voiceIssues", JSON.stringify(updated));
  };

  const handleProductChange = (e) =>
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });

  const handleArtisanChange = (e) =>
    setNewArtisan({ ...newArtisan, [e.target.name]: e.target.value });

  const addProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      alert("Product name and price are required.");
      return;
    }

    const artisanName = newProduct.artisan;

    const product = {
      id: Date.now(),
      name: newProduct.name,
      description: newProduct.description,
      price: Number(newProduct.price),
      artisan: artisanName || "Unknown Artisan",
    };
    const updatedProducts = [...products, product];
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    setNewProduct({ name: "", description: "", price: "", artisan: "" });
  };

  const deleteProduct = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  const addArtisan = (e) => {
    e.preventDefault();
    if (!newArtisan.name) {
      alert("Artisan name is required.");
      return;
    }
    const artisan = {
      id: Date.now(),
      name: newArtisan.name,
      craft: newArtisan.craft,
      region: newArtisan.region,
      experience: newArtisan.experience,
    };
    const updatedArtisans = [...artisans, artisan];
    setArtisans(updatedArtisans);
    localStorage.setItem("artisans", JSON.stringify(updatedArtisans));
    setNewArtisan({
      name: "",
      craft: "",
      region: "",
      experience: "",
    });
  };

  const customerChatUsers = [
    ...new Set(
      chats
        .filter((m) => m.fromRole === "customer")
        .map((m) => m.from)
    ),
  ];

  const selectedConversation = chats.filter(
    (m) =>
      selectedChatUser &&
      ((m.from === selectedChatUser && m.to === currentUser.username) ||
        (m.from === currentUser.username && m.to === selectedChatUser))
  );

  const sendAdminReply = (e) => {
    e.preventDefault();
    if (!selectedChatUser || !adminReply.trim()) {
      alert("Select a customer and type a message.");
      return;
    }
    const newMessage = {
      id: Date.now(),
      from: currentUser.username,
      fromRole: currentUser.role,
      to: selectedChatUser,
      text: adminReply,
      createdAt: new Date().toLocaleString(),
    };
    const updated = [...chats, newMessage];
    setChats(updated);
    localStorage.setItem("chats", JSON.stringify(updated));
    setAdminReply("");
  };

  // simple stats
  const totalCustomers = users.filter((u) => u.role === "customer").length;
  const totalArtisans = users.filter((u) => u.role === "artisan").length;
  const totalConsultants = users.filter((u) => u.role === "consultant").length;

  return (
    <div className="auth-card">
      <h2>Admin Dashboard</h2>
      <p>Welcome, {currentUser.username} (Admin)</p>
             {/* Advanced Features Summary */}
      <h3>Advanced Features Implemented</h3>
      <ul>
        <li>
          <strong>Payment Gateway (Mock):</strong> Customers can choose UPI / Card / Cash on Delivery
          and payment status is saved with each order.
        </li>
        <li>
          <strong>CAPTCHA in Registration:</strong> Simple math-based CAPTCHA to prevent bot
          registrations.
        </li>
        <li>
          <strong>Role-based Dashboards:</strong> Separate dashboards for Admin, Customer, Artisan,
          and Cultural Consultant with different powers.
        </li>
        <li>
          <strong>Support Chat:</strong> Customers can chat with Admin, and Admin replies from the
          dashboard. Messages are stored in localStorage.
        </li>
        <li>
          <strong>Artisan Voice Support:</strong> Artisans can speak in Indian languages, browser
          converts to text and sends to Consultant.
        </li>
      </ul>

      {/* Quick stats */}
      <h3>App Status Overview</h3>
      <ul>
        <li>Total registered users: {users.length}</li>
        <li>Customers: {totalCustomers}</li>
        <li>Artisans: {totalArtisans}</li>
        <li>Cultural Consultants: {totalConsultants}</li>
        <li>Total products: {products.length}</li>
        <li>Total orders: {orders.length}</li>
      </ul>

      {/* Registered Users */}
      <h3>Registered Users</h3>
      <ul>
        {users.map((u, i) => (
          <li key={i}>
            {u.username} — <strong>{u.role}</strong>
          </li>
        ))}
      </ul>

      {/* Add New Product */}
      <h3 style={{ marginTop: "1rem" }}>Add New Product</h3>
      <form onSubmit={addProduct}>
        <input
          name="name"
          placeholder="Product name"
          value={newProduct.name}
          onChange={handleProductChange}
        />
        <input
          name="description"
          placeholder="Description"
          value={newProduct.description}
          onChange={handleProductChange}
        />
        <input
          name="price"
          type="number"
          placeholder="Price (₹)"
          value={newProduct.price}
          onChange={handleProductChange}
        />
        <input
          name="artisan"
          list="artisan-list"
          placeholder="Artisan name (or select)"
          value={newProduct.artisan}
          onChange={handleProductChange}
        />
        <datalist id="artisan-list">
          {artisans.map((a) => (
            <option key={a.id} value={a.name} />
          ))}
        </datalist>
        <button className="btn-primary">Add Product</button>
      </form>

      {/* Products & who ordered */}
      <h3 style={{ marginTop: "1rem" }}>Products & Who Ordered</h3>
      {products.length === 0 ? (
        <p>No products.</p>
      ) : (
        <ul>
          {products.map((p) => {
            const orderedBy = [
              ...new Set(
                orders
                  .filter((o) => o.productId === p.id)
                  .map((o) => o.customer)
              ),
            ];
            return (
              <li key={p.id} style={{ marginBottom: "6px" }}>
                <strong>{p.name}</strong> (₹{p.price}) – Artisan:{" "}
                {p.artisan || "N/A"}
                <br />
                <span>
                  Ordered by:{" "}
                  {orderedBy.length ? orderedBy.join(", ") : "No orders yet"}
                </span>
                <button
                  className="btn-primary"
                  style={{
                    marginLeft: "10px",
                    padding: "4px 10px",
                    background: "crimson",
                  }}
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Orders table */}
      <h3 style={{ marginTop: "1rem" }}>All Orders (Tracking)</h3>
      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "0.75rem",
          }}
        >
          <thead>
            <tr>
              <th style={{ borderBottom: "1px solid #ccc" }}>Order ID</th>
              <th style={{ borderBottom: "1px solid #ccc" }}>Product</th>
              <th style={{ borderBottom: "1px solid #ccc" }}>Customer</th>
              <th style={{ borderBottom: "1px solid #ccc" }}>Total</th>
              <th style={{ borderBottom: "1px solid #ccc" }}>Payment</th>
              <th style={{ borderBottom: "1px solid #ccc" }}>Placed On</th>
              <th style={{ borderBottom: "1px solid #ccc" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td style={{ borderBottom: "1px solid #eee" }}>{o.id}</td>
                <td style={{ borderBottom: "1px solid #eee" }}>
                  {o.productName}
                </td>
                <td style={{ borderBottom: "1px solid #eee" }}>
                  {o.customer}
                </td>
                <td style={{ borderBottom: "1px solid #eee" }}>
                  ₹{o.totalCost}
                </td>
                <td style={{ borderBottom: "1px solid #eee" }}>
                  {o.paymentMethod} – {o.paymentStatus}
                </td>
                <td style={{ borderBottom: "1px solid #eee" }}>
                  {o.createdAt}
                </td>
                <td style={{ borderBottom: "1px solid #eee" }}>
                  <select
                    value={o.status}
                    onChange={(e) =>
                      updateOrderStatus(o.id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Packed">Packed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Introduce New Artisans */}
      <h3 style={{ marginTop: "1rem" }}>Introduce New Artisans</h3>
      <form onSubmit={addArtisan}>
        <input
          name="name"
          placeholder="Artisan name"
          value={newArtisan.name}
          onChange={handleArtisanChange}
        />
        <input
          name="craft"
          placeholder="Craft type (e.g., bamboo, pottery)"
          value={newArtisan.craft}
          onChange={handleArtisanChange}
        />
        <input
          name="region"
          placeholder="Region / Tribe"
          value={newArtisan.region}
          onChange={handleArtisanChange}
        />
        <input
          name="experience"
          placeholder="Experience (years)"
          value={newArtisan.experience}
          onChange={handleArtisanChange}
        />
        <button className="btn-primary">Add Artisan</button>
      </form>

      <h4 style={{ marginTop: "0.8rem" }}>Artisan Directory</h4>
      {artisans.length === 0 ? (
        <p>No artisans added yet.</p>
      ) : (
        <ul>
          {artisans.map((a) => (
            <li key={a.id}>
              <strong>{a.name}</strong>
              {a.craft && ` – ${a.craft}`}
              {a.region && ` (${a.region})`}
              {a.experience && ` • ${a.experience} years experience`}
            </li>
          ))}
        </ul>
      )}

      {/* Artisan Voice Issues */}
      <h3 style={{ marginTop: "1rem" }}>Artisan Voice Issues</h3>
      {voiceIssues.length === 0 ? (
        <p>No issues submitted yet.</p>
      ) : (
        <ul>
          {voiceIssues.map((issue) => (
            <li key={issue.id}>
              <strong>{issue.artisan}</strong>: {issue.message} <br />
              <small>{issue.createdAt}</small> —{" "}
              <strong>{issue.status}</strong>
              {issue.status !== "Solved" && (
                <button
                  className="btn-primary"
                  style={{
                    marginLeft: "8px",
                    padding: "4px 8px",
                    fontSize: 12,
                  }}
                  onClick={() => updateIssueStatus(issue.id, "Solved")}
                >
                  Mark Solved
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Support Chat Section */}
      <h3 style={{ marginTop: "1rem" }}>Customer Support Chats</h3>
      {customerChatUsers.length === 0 ? (
        <p>No chat messages from customers yet.</p>
      ) : (
        <>
          <label>
            Select customer:&nbsp;
            <select
              value={selectedChatUser}
              onChange={(e) => setSelectedChatUser(e.target.value)}
            >
              <option value="">-- Choose --</option>
              {customerChatUsers.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </label>

          {selectedChatUser && (
            <div
              style={{
                marginTop: "8px",
                maxHeight: "200px",
                overflowY: "auto",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "8px",
                background: "rgba(255,255,255,0.9)",
              }}
            >
              {selectedConversation.length === 0 ? (
                <p>No messages yet.</p>
              ) : (
                selectedConversation.map((m) => (
                  <div
                    key={m.id}
                    style={{
                      textAlign:
                        m.from === currentUser.username ? "right" : "left",
                      marginBottom: "4px",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        padding: "4px 8px",
                        borderRadius: "12px",
                        background:
                          m.from === currentUser.username
                            ? "#cce5ff"
                            : "#e6ffe6",
                      }}
                    >
                      <strong>{m.from}:</strong> {m.text}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          <form onSubmit={sendAdminReply} style={{ marginTop: "8px" }}>
            <textarea
              placeholder="Reply to customer..."
              value={adminReply}
              onChange={(e) => setAdminReply(e.target.value)}
              style={{ width: "100%", minHeight: "60px" }}
            />
            <button className="btn-primary" style={{ marginTop: "4px" }}>
              Send Reply
            </button>
          </form>
        </>
      )}
    </div>
  );
};

/* CUSTOMER: see & track own orders + chat with admin */

const DashboardCustomer = ({ currentUser }) => {
  const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
  const [chats, setChats] = useState([]);
  const [chatText, setChatText] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("chats")) || [];
    setChats(stored);
  }, []);

  const myOrders = allOrders.filter(
    (o) => o.customer === currentUser.username
  );

  const myChats = chats.filter(
    (m) =>
      (m.from === currentUser.username && m.to === "admin") ||
      (m.fromRole === "admin" && m.to === currentUser.username)
  );

  const sendChat = (e) => {
    e.preventDefault();
    if (!chatText.trim()) return;

    const newMsg = {
      id: Date.now(),
      from: currentUser.username,
      fromRole: currentUser.role,
      to: "admin",
      text: chatText,
      createdAt: new Date().toLocaleString(),
    };
    const updated = [...chats, newMsg];
    setChats(updated);
    localStorage.setItem("chats", JSON.stringify(updated));
    setChatText("");
  };

  return (
    <div className="auth-card">
      <h2>Customer Dashboard</h2>
      <p>Welcome, {currentUser.username} (Customer)</p>
      <ul>
        <li>Browse and order tribal handicrafts.</li>
        <li>Track your order status below.</li>
        <li>Chat with admin for help and support.</li>
      </ul>

      <h3 style={{ marginTop: "1rem" }}>My Orders</h3>
      {myOrders.length === 0 ? (
        <p>No orders yet. Go to Products and place your first order!</p>
      ) : (
        <ul>
          {myOrders.map((o) => (
            <li key={o.id}>
              {o.productName} — ₹{o.totalCost} —{" "}
              <strong>{o.status}</strong> ({o.createdAt}) <br />
              <small>
                Payment: {o.paymentMethod} ({o.paymentStatus})
              </small>
            </li>
          ))}
        </ul>
      )}

      <h3 style={{ marginTop: "1rem" }}>Chat with Admin</h3>
      <div
        style={{
          maxHeight: "200px",
          overflowY: "auto",
          border: "1px solid #ccc",
          padding: "8px",
          borderRadius: "8px",
          background: "rgba(255,255,255,0.9)",
        }}
      >
        {myChats.length === 0 ? (
          <p>No messages yet. Say hi to admin!</p>
        ) : (
          myChats.map((m) => (
            <div
              key={m.id}
              style={{
                textAlign:
                  m.from === currentUser.username ? "right" : "left",
                marginBottom: "4px",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  padding: "4px 8px",
                  borderRadius: "12px",
                  background:
                    m.from === currentUser.username ? "#cce5ff" : "#e6ffe6",
                }}
              >
                <strong>{m.from}:</strong> {m.text}
              </span>
            </div>
          ))
        )}
      </div>

      <form onSubmit={sendChat} style={{ marginTop: "8px" }}>
        <textarea
          placeholder="Type message to admin..."
          value={chatText}
          onChange={(e) => setChatText(e.target.value)}
          style={{ width: "100%", minHeight: "60px" }}
        />
        <button className="btn-primary" style={{ marginTop: "4px" }}>
          Send
        </button>
      </form>
    </div>
  );
};

/* ARTISAN DASHBOARD: profile + voice issue (voice → text) */

const DashboardArtisan = ({ currentUser }) => {
  const [profile, setProfile] = useState(null);
  const [issueText, setIssueText] = useState("");
  const [myIssues, setMyIssues] = useState([]);

  const [isRecording, setIsRecording] = useState(false);
  const [selectedLang, setSelectedLang] = useState("hi-IN"); // default Hindi

  useEffect(() => {
    const arts = JSON.parse(localStorage.getItem("artisans")) || [];
    const p = arts.find((a) => a.name === currentUser.username);
    setProfile(p || null);

    const allIssues = JSON.parse(localStorage.getItem("voiceIssues")) || [];
    setMyIssues(allIssues.filter((i) => i.artisan === currentUser.username));
  }, [currentUser.username]);

  const startVoiceCapture = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Voice input is not supported in this browser. Please type your issue."
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = selectedLang;
    recognition.continuous = false    ;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setIssueText((prev) => (prev ? prev + " " + transcript : transcript));
    };

    recognition.onerror = () => {
      alert("Error while capturing voice. Please try again.");
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  const submitIssue = (e) => {
    e.preventDefault();
    if (!issueText.trim()) {
      alert(
        "Please speak or type your issue. It will be sent as text to the Cultural Consultant."
      );
      return;
    }

    const allIssues = JSON.parse(localStorage.getItem("voiceIssues")) || [];
    const newIssue = {
      id: Date.now(),
      artisan: currentUser.username,
      message: issueText,
      language: selectedLang,
      createdAt: new Date().toLocaleString(),
      status: "New",
      response: "",
    };

    const updated = [...allIssues, newIssue];
    localStorage.setItem("voiceIssues", JSON.stringify(updated));
    setMyIssues(updated.filter((i) => i.artisan === currentUser.username));
    setIssueText("");
    alert("Your voice message has been converted to text and sent to Consultant.");
  };

  return (
    <div className="auth-card">
      <h2>Artisan Dashboard</h2>
      <p>Welcome, {currentUser.username} (Artisan)</p>

      <h3>My Profile</h3>
      {profile ? (
        <ul>
          <li>
            <strong>Name:</strong> {profile.name}
          </li>
          <li>
            <strong>Craft:</strong> {profile.craft || "N/A"}
          </li>
          <li>
            <strong>Region:</strong> {profile.region || "N/A"}
          </li>
          <li>
            <strong>Experience:</strong>{" "}
            {profile.experience ? `${profile.experience} years` : "N/A"}
          </li>
        </ul>
      ) : (
        <p>No profile set yet. Please ask Admin to add your profile.</p>
      )}

      <h3 style={{ marginTop: "1rem" }}>Voice Message to Consultant</h3>
      <p style={{ fontSize: "14px" }}>
        You can speak in your own language (Hindi, Telugu, Tamil, etc.). The
        browser converts your voice to text and sends it to the Cultural
        Consultant.
      </p>

      <div style={{ marginBottom: "8px" }}>
        <label>
          Choose language for speech recognition:&nbsp;
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
          >
            <option value="hi-IN">Hindi (hi-IN)</option>
            <option value="te-IN">Telugu (te-IN)</option>
            <option value="ta-IN">Tamil (ta-IN)</option>
            <option value="kn-IN">Kannada (kn-IN)</option>
            <option value="ml-IN">Malayalam (ml-IN)</option>
            <option value="bn-IN">Bengali (bn-IN)</option>
            <option value="gu-IN">Gujarati (gu-IN)</option>
            <option value="mr-IN">Marathi (mr-IN)</option>
            <option value="en-IN">English (en-IN)</option>
          </select>
        </label>
      </div>

      <button
        type="button"
        className="btn-primary"
        onClick={startVoiceCapture}
        disabled={isRecording}
      >
        {isRecording ? "Listening..." : "🎤 Speak your problem / idea"}
      </button>

      <form onSubmit={submitIssue}>
        <textarea
          rows="4"
          style={{ width: "100%", marginTop: "10px", marginBottom: "8px" }}
          placeholder="Recognised text will appear here. You can also type or edit it."
          value={issueText}
          onChange={(e) => setIssueText(e.target.value)}
        />
        <button className="btn-primary">Send to Consultant</button>
      </form>

      <h4 style={{ marginTop: "1rem" }}>My Voice Messages & Replies</h4>
      {myIssues.length === 0 ? (
        <p>No messages submitted yet.</p>
      ) : (
        <ul>
          {myIssues.map((i) => (
            <li key={i.id} style={{ marginBottom: "10px" }}>
              <div>
                <strong>Submitted:</strong> {i.createdAt}
              </div>
              <div>
                <strong>Text:</strong> {i.message}
              </div>
              <div>
                <strong>Status:</strong> {i.status}
              </div>
              {i.response && (
                <div>
                  <strong>Consultant Reply:</strong> {i.response}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/* CONSULTANT dashboard: reviews + artisan voice issues */

const DashboardConsultant = ({ currentUser }) => {
  const [reviews, setReviews] = useState([]);
  const [voiceIssues, setVoiceIssues] = useState([]);

  useEffect(() => {
    const storedReviews = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(storedReviews);

    const storedIssues = JSON.parse(localStorage.getItem("voiceIssues")) || [];
    setVoiceIssues(storedIssues);
  }, []);

  const updateReviews = (updated) => {
    setReviews(updated);
    localStorage.setItem("reviews", JSON.stringify(updated));
  };

  const handleReviewTextChange = (id, newText) => {
    const updated = reviews.map((r) =>
      r.id === id ? { ...r, text: newText } : r
    );
    updateReviews(updated);
  };

  const handleReviewStatusChange = (id, newStatus) => {
    const updated = reviews.map((r) =>
      r.id === id ? { ...r, status: newStatus } : r
    );
    updateReviews(updated);
  };

  const updateIssues = (updated) => {
    setVoiceIssues(updated);
    localStorage.setItem("voiceIssues", JSON.stringify(updated));
  };

  const changeIssueStatus = (id, newStatus) => {
    const updated = voiceIssues.map((i) =>
      i.id === id ? { ...i, status: newStatus } : i
    );
    updateIssues(updated);
  };

  const changeIssueReply = (id, newReply) => {
    const updated = voiceIssues.map((i) =>
      i.id === id ? { ...i, response: newReply } : i
    );
    updateIssues(updated);
  };

  return (
    <div className="auth-card">
      <h2>Cultural Consultant Dashboard</h2>
      <p>Welcome, {currentUser.username} (Cultural Consultant)</p>
      <ul>
        <li>Check customer reviews for cultural accuracy and tone.</li>
        <li>Read artisan voice messages (converted to text).</li>
        <li>Respond in English and update the status of each issue.</li>
      </ul>

      {/* Section 1: Reviews */}
      <h3 style={{ marginTop: "1rem" }}>Customer Reviews (Moderation)</h3>
      {reviews.length === 0 ? (
        <p>No reviews submitted yet.</p>
      ) : (
        <div style={{ maxHeight: "300px", overflowY: "auto" }}>
          {reviews.map((r) => (
            <div
              key={r.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "10px",
                background: "rgba(255,255,255,0.9)",
              }}
            >
              <p>
                <strong>Product:</strong> {r.productName}
              </p>
              <p>
                <strong>Customer:</strong> {r.customer}
              </p>
              <p>
                <strong>Submitted on:</strong> {r.createdAt}
              </p>

              <textarea
                value={r.text}
                onChange={(e) =>
                  handleReviewTextChange(r.id, e.target.value)
                }
                style={{ width: "100%", minHeight: "70px" }}
              />

              <div style={{ marginTop: "6px" }}>
                <label>
                  <strong>Status: </strong>
                </label>
                <select
                  value={r.status}
                  onChange={(e) =>
                    handleReviewStatusChange(r.id, e.target.value)
                  }
                  style={{ marginLeft: "6px" }}
                >
                  <option value="Pending consultant check">
                    Pending consultant check
                  </option>
                  <option value="Approved">Approved</option>
                  <option value="Needs correction">Needs correction</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Section 2: Artisan voice issues */}
      <h3 style={{ marginTop: "1rem" }}>Artisan Voice Messages (Text)</h3>
      {voiceIssues.length === 0 ? (
        <p>No voice messages from artisans yet.</p>
      ) : (
        <div style={{ maxHeight: "300px", overflowY: "auto" }}>
          {voiceIssues.map((i) => (
            <div
              key={i.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "10px",
                background: "rgba(255,255,255,0.9)",
              }}
            >
              <p>
                <strong>Artisan:</strong> {i.artisan}
              </p>
              <p>
                <strong>Spoken language code:</strong> {i.language}
              </p>
              <p>
                <strong>Submitted on:</strong> {i.createdAt}
              </p>
              <p>
                <strong>Text from voice:</strong> {i.message}
              </p>

              <div style={{ marginTop: "6px" }}>
                <label>
                  <strong>Status: </strong>
                </label>
                <select
                  value={i.status}
                  onChange={(e) =>
                    changeIssueStatus(i.id, e.target.value)
                  }
                  style={{ marginLeft: "6px" }}
                >
                  <option value="New">New</option>
                  <option value="In progress">In progress</option>
                  <option value="Solved">Solved</option>
                </select>
              </div>

              <textarea
                style={{ width: "100%", minHeight: "70px", marginTop: "6px" }}
                placeholder="Write your guidance / solution in English..."
                value={i.response || ""}
                onChange={(e) => changeIssueReply(i.id, e.target.value)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ------------ Artisan Profile Page (public view) ------------- */

const ArtisanProfile = () => {
  const params = useParams();
  const artisanName = decodeURIComponent(params.name || "");

  const artisans = JSON.parse(localStorage.getItem("artisans")) || [];
  const products = JSON.parse(localStorage.getItem("products")) || [];

  const profile = artisans.find((a) => a.name === artisanName);
  const itemsMade = products.filter((p) => p.artisan === artisanName);

  if (!artisanName || !profile) {
    return (
      <div className="auth-card">
        <h2>Artisan Not Found</h2>
        <p>Artisan profile is not available.</p>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <h2>Artisan Profile</h2>
      <p>
        <strong>Name:</strong> {profile.name}
      </p>
      <p>
        <strong>Craft:</strong> {profile.craft || "N/A"}
      </p>
      <p>
        <strong>Region:</strong> {profile.region || "N/A"}
      </p>
      <p>
        <strong>Experience:</strong>{" "}
        {profile.experience ? `${profile.experience} years` : "N/A"}
      </p>

      <h3 style={{ marginTop: "1rem" }}>Products by this Artisan</h3>
      {itemsMade.length === 0 ? (
        <p>No products added yet by this artisan.</p>
      ) : (
        <ul>
          {itemsMade.map((p) => (
            <li key={p.id}>
              {p.name} — ₹{p.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/* ------------ Routing ------------- */

const AppRoutes = ({ currentUser, setCurrentUser }) => {
  const location = useLocation();

  if (
    !currentUser &&
    location.pathname !== "/login" &&
    location.pathname !== "/register"
  ) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          currentUser ? (
            <Navigate to="/home" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/login"
        element={<Login onLogin={(u) => setCurrentUser(u)} />}
      />
      <Route path="/register" element={<Register />} />

      <Route
        path="/home"
        element={
          <Protected currentUser={currentUser}>
            <Home currentUser={currentUser} />
          </Protected>
        }
      />

      <Route
        path="/products"
        element={
          <Protected currentUser={currentUser}>
            <Products currentUser={currentUser} />
          </Protected>
        }
      />

      {/* ADMIN route – only admin can see this */}
      <Route
        path="/dashboard-admin"
        element={
          <Protected currentUser={currentUser}>
            {currentUser && currentUser.role === "admin" ? (
              <DashboardAdmin currentUser={currentUser} />
            ) : currentUser ? (
              <Navigate to={getDashboardPath(currentUser.role)} replace />
            ) : (
              <Navigate to="/login" replace />
            )}
          </Protected>
        }
      />

      <Route
        path="/dashboard-artisan"
        element={
          <Protected currentUser={currentUser}>
            <DashboardArtisan currentUser={currentUser} />
          </Protected>
        }
      />
      <Route
        path="/dashboard-customer"
        element={
          <Protected currentUser={currentUser}>
            <DashboardCustomer currentUser={currentUser} />
          </Protected>
        }
      />
      <Route
        path="/dashboard-consultant"
        element={
          <Protected currentUser={currentUser}>
            <DashboardConsultant currentUser={currentUser} />
          </Protected>
        }
      />

      <Route
        path="/artisan/:name"
        element={
          <Protected currentUser={currentUser}>
            <ArtisanProfile />
          </Protected>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

/* ------------ MAIN APP ------------- */

function App() {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  // seed products into localStorage the first time
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products"));
    if (!stored || stored.length === 0) {
      localStorage.setItem("products", JSON.stringify(defaultProducts));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  return (
    <BrowserRouter>
      <Navbar currentUser={currentUser} onLogout={handleLogout} />
      <main className="container">
        <AppRoutes currentUser={currentUser} setCurrentUser={setCurrentUser} />
      </main>
    </BrowserRouter>
  );
}

export default App;
