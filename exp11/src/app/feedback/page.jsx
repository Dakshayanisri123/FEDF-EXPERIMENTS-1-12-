"use client";
import { useState, useEffect } from "react";

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    const res = await fetch("/api/feedback");
    const data = await res.json();
    setFeedbacks(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, comment }),
    });
    setLoading(false);
    if (res.ok) {
      setName("");
      setComment("");
      fetchFeedbacks();
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">Feedback Form</h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-gray-100 p-4 rounded-lg shadow-md">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
        <textarea
          placeholder="Your Comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full"
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>

      <h2 className="text-2xl font-semibold mt-6 mb-2">All Feedback</h2>
      <ul className="space-y-2">
        {feedbacks.length === 0 ? (
          <p className="text-gray-500">No feedback yet.</p>
        ) : (
          feedbacks.map((f) => (
            <li key={f._id} className="bg-white p-3 border rounded shadow-sm">
              <p className="font-bold">{f.name}</p>
              <p>{f.comment}</p>
              <small className="text-gray-400">
                {new Date(f.createdAt).toLocaleString()}
              </small>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
