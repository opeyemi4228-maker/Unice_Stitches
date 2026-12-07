"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function StudioLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await axios.post("/api/seller/login", { username, password });
      router.replace("/seller");
      router.refresh();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't sign in. Please try again.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="w-full max-w-sm space-y-5">
      <div className="text-center">
        <h1 className="text-4xl">Studio</h1>
        <p className="mt-2 text-sm text-stone">Sign in to manage designs and orders.</p>
      </div>
      <div>
        <label htmlFor="username" className="label">Username</label>
        <input
          id="username"
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="field"
        />
      </div>
      <div>
        <label htmlFor="password" className="label">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="field"
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn-dark w-full disabled:opacity-60">
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
