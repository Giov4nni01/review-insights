"use client";

import { useState } from "react";
import { MAX_REVIEW_LENGTH } from "./review-limits.js";

export default function Home() {
  const [review, setReview] = useState("");
  const [message, setMessage] = useState("");
  const isTooLong = review.length > MAX_REVIEW_LENGTH;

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
        aria-describedby="review-counter"
        aria-invalid={isTooLong}
      />
      <p id="review-counter" className={isTooLong ? "counter over-limit" : "counter"}>
        {review.length.toLocaleString("en-US")} / {MAX_REVIEW_LENGTH.toLocaleString("en-US")} characters
        {isTooLong && ". Your review is too long. Please shorten it to submit."}
      </p>
      <button type="button" onClick={submitReview} disabled={isTooLong}>Submit review</button>
      <p role="status">{message}</p>
    </main>
  );
}
