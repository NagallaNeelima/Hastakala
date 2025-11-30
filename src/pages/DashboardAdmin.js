const DashboardAdmin = ({ currentUser }) => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [artisans, setArtisans] = useState([]);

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

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("orders")) || []);
    setProducts(JSON.parse(localStorage.getItem("products")) || defaultProducts);
    setArtisans(JSON.parse(localStorage.getItem("artisans")) || []);
  }, []);

  /* ➤ Add new product */
  const addProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return alert("Enter product name & price");

    const updated = [...products, { id: Date.now(), ...newProduct }];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
    setNewProduct({ name: "", description: "", price: "", artisan: "" });

    alert("Product added successfully!");
  };

  /* ➤ Add new artisan */
  const addArtisan = (e) => {
    e.preventDefault();
    if (!newArtisan.name) return alert("Enter artisan name");

    const updated = [...artisans, { id: Date.now(), ...newArtisan }];
    setArtisans(updated);
    localStorage.setItem("artisans", JSON.stringify(updated));
    setNewArtisan({ name: "", craft: "", region: "", experience: "" });

    alert("Artisan added successfully!");
  };

  return (
    <div className="auth-card">
      <h2>Admin Dashboard</h2>
      <p>Welcome, {currentUser.username} (Admin)</p>

      {/* ➤ Add Product Form */}
      <h3>Add New Product 🛍</h3>
      <form onSubmit={addProduct}>
        <input name="name" placeholder="Product name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
        />
        <input name="description" placeholder="Description"
          value={newProduct.description}
          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
        />
        <input name="price" type="number" placeholder="Price ₹"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        />
        <input name="artisan" list="artisan-list" placeholder="Artisan (select or type)"
          value={newProduct.artisan}
          onChange={(e) => setNewProduct({ ...newProduct, artisan: e.target.value })}
        />
        <datalist id="artisan-list">
          {artisans.map((a) => <option key={a.id} value={a.name} />)}
        </datalist>
        <button className="btn-primary">Add Product</button>
      </form>

      {/* ➤ Add Artisan Form */}
      <h3 style={{ marginTop: "1rem" }}>Add New Artisan 👨‍🏭</h3>
      <form onSubmit={addArtisan}>
        <input name="name" placeholder="Artisan name"
          value={newArtisan.name}
          onChange={(e) => setNewArtisan({ ...newArtisan, name: e.target.value })}
        />
        <input name="craft" placeholder="Craft (bamboo, terracotta, dokra etc.)"
          value={newArtisan.craft}
          onChange={(e) => setNewArtisan({ ...newArtisan, craft: e.target.value })}
        />
        <input name="region" placeholder="Region / State / Tribe"
          value={newArtisan.region}
          onChange={(e) => setNewArtisan({ ...newArtisan, region: e.target.value })}
        />
        <input name="experience" placeholder="Experience (years)"
          value={newArtisan.experience}
          onChange={(e) => setNewArtisan({ ...newArtisan, experience: e.target.value })}
        />
        <button className="btn-primary">Add Artisan</button>
      </form>
    </div>
  );
};
