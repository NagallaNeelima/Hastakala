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

  // ---------- Review moderation helpers ----------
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

  // ---------- Artisan voice issue helpers ----------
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

      {/* ====== SECTION 1: CUSTOMER REVIEWS ====== */}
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

      {/* ====== SECTION 2: ARTISAN VOICE ISSUES ====== */}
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
                onChange={(e) =>
                  changeIssueReply(i.id, e.target.value)
                }
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
