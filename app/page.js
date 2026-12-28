"use client";

import { useState } from "react";

export default function Home() {
  const [review, setReview] = useState("");
  const [message, setMessage] = useState("");

  async function submitReview() {
    setMessage("Submitting...");

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ review }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Could not submit your review.");
        return;
      }

      setMessage(data.message);
    } catch {
      setMessage("Could not submit your review. Please try again.");
    }
  }

  return (
    <main>
      <h1>Review Insights</h1>
      <p>Share your experience with our product.</p>
      <label htmlFor="review">Your review</label>
      <textarea
        id="review"
        name="review"
        rows={6}
        value={review}
        onChange={(event) => setReview(event.target.value)}
      />
      <button type="button" onClick={submitReview}>Submit review</button>
      <p role="status">{message}</p>
    </main>
  );
}
