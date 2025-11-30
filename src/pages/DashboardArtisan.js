/* ARTISAN DASHBOARD: profile + products + orders + voice issue */

const DashboardArtisan = ({ currentUser }) => {
  const [profile, setProfile] = useState(null);
  const [issueText, setIssueText] = useState("");
  const [myIssues, setMyIssues] = useState([]);
  const [myProducts, setMyProducts] = useState([]);
  const [myOrders, setMyOrders] = useState([]);

  // voice related state
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  useEffect(() => {
    const arts = JSON.parse(localStorage.getItem("artisans")) || [];
    const p = arts.find((a) => a.name === currentUser.username);
    setProfile(p || null);

    const allIssues = JSON.parse(localStorage.getItem("voiceIssues")) || [];
    setMyIssues(allIssues.filter((i) => i.artisan === currentUser.username));

    const allProducts = JSON.parse(localStorage.getItem("products")) || [];
    const mine = allProducts.filter(
      (prod) => prod.artisan === currentUser.username
    );
    setMyProducts(mine);

    const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const received = allOrders.filter(
      (o) => o.artisan === currentUser.username
    );
    setMyOrders(received);

    // check browser support once
    if (
      typeof window !== "undefined" &&
      !("SpeechRecognition" in window) &&
      !("webkitSpeechRecognition" in window)
    ) {
      setSpeechSupported(false);
    }
  }, [currentUser.username]);

  // start voice capture and put recognised text into issueText
  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      alert(
        "Your browser does not support voice input. Please type your issue instead."
      );
      return;
    }

    const recognition = new SpeechRecognition();
    // you can change this to any Indian language you like, e.g. 'hi-IN', 'te-IN'
    recognition.lang = "hi-IN"; // recognise Hindi-style speech; English also usually works
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert("Could not capture your voice. Please try again or type it.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      let combined = "";
      for (let i = 0; i < event.results.length; i++) {
        combined += event.results[i][0].transcript + " ";
      }
      setIssueText(combined.trim());
    };

    recognition.start();
  };

  const submitIssue = (e) => {
    e.preventDefault();
    if (!issueText.trim()) {
      alert(
        "Please speak or type your issue (this is treated like a voice message for consultant)."
      );
      return;
    }
    const allIssues = JSON.parse(localStorage.getItem("voiceIssues")) || [];
    const translated = translateToEnglish(issueText);
    const newIssue = {
      id: Date.now(),
      artisan: currentUser.username,
      originalText: issueText,
      translatedText: translated,
      createdAt: new Date().toLocaleString(),
      status: "Open",
    };
    const updated = [...allIssues, newIssue];
    localStorage.setItem("voiceIssues", JSON.stringify(updated));
    setMyIssues(updated.filter((i) => i.artisan === currentUser.username));
    setIssueText("");
    alert("Your voice idea/problem has been sent to the consultant.");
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

      <h3 style={{ marginTop: "1rem" }}>My Products & Orders</h3>
      {myProducts.length === 0 ? (
        <p>No products are registered under your name yet.</p>
      ) : (
        <ul>
          {myProducts.map((p) => {
            const count = myOrders.filter(
              (o) => o.productId === p.id
            ).length;
            return (
              <li key={p.id}>
                {p.name} — ₹{p.price} — Orders received: {count}
              </li>
            );
          })}
        </ul>
      )}

      <h3 style={{ marginTop: "1rem" }}>Send Voice Issue / Idea</h3>
      <p style={{ fontSize: "14px" }}>
        You can speak in any Indian language. Click the mic button and talk;
        the text appears below. Then we convert it to English and send it to
        the consultant.
      </p>

      {/* Voice button */}
      {speechSupported ? (
        <button
          type="button"
          className="btn-primary"
          style={{ marginBottom: "8px" }}
          onClick={startVoiceInput}
        >
          {isListening ? "Listening..." : "🎙 Speak (voice input)"}
        </button>
      ) : (
        <p style={{ color: "red", fontSize: "13px" }}>
          Voice input not supported in this browser. Please type your issue
          below.
        </p>
      )}

      <form onSubmit={submitIssue}>
        <textarea
          rows="3"
          style={{ width: "100%", marginTop: "8px", marginBottom: "8px" }}
          placeholder="Your spoken text will appear here, or you can type directly..."
          value={issueText}
          onChange={(e) => setIssueText(e.target.value)}
        />
        <button className="btn-primary">Send to Consultant</button>
      </form>

      <h4 style={{ marginTop: "1rem" }}>My Submitted Issues</h4>
      {myIssues.length === 0 ? (
        <p>No issues submitted yet.</p>
      ) : (
        <ul>
          {myIssues.map((i) => (
            <li key={i.id}>
              {i.originalText} <br />
              <small>{i.createdAt}</small> — <strong>{i.status}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
