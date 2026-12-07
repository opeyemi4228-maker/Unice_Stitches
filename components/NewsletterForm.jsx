"use client";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function NewsletterForm({ dark = false }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const { data } = await axios.post("/api/newsletter", { email });
      toast.success(data.message);
      setEmail("");
      setStatus("done");
    } catch (error) {
      toast.error(error.response?.data?.message || "Please try again.");
      setStatus("idle");
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md">
      <label htmlFor={dark ? "newsletter-footer" : "newsletter"} className="sr-only">
        Email address
      </label>
      <input
        id={dark ? "newsletter-footer" : "newsletter"}
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className={`min-w-0 flex-1 border px-4 py-3 text-sm focus:outline-none ${
          dark
            ? "border-ivory/30 bg-transparent text-ivory placeholder:text-ivory/50 focus:border-ivory"
            : "border-ink/20 bg-white text-ink placeholder:text-stone focus:border-ink"
        }`}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className={dark ? "btn bg-ivory text-ink hover:bg-sand" : "btn-dark"}
      >
        {status === "loading" ? "..." : status === "done" ? "Joined" : "Join"}
      </button>
    </form>
  );
}
