"use client";

import { useEffect, useState } from "react";

const MESSAGE = "hijdya";

export default function Page() {
  const [redirected, setRedirected] = useState(false);

  useEffect(() => {
    const encoded = encodeURIComponent(MESSAGE);
    const url = `https://api.whatsapp.com/send?text=${encoded}`;
    const timer = setTimeout(() => {
      window.location.href = url;
      setRedirected(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const encoded = encodeURIComponent(MESSAGE);
  const shareUrl = `https://api.whatsapp.com/send?text=${encoded}`;

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: 720, textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
          Opening WhatsApp?
        </h1>
        <p style={{ opacity: 0.85, marginBottom: "1.25rem" }}>
          If it doesn't open automatically, click the button below and choose the
          contact ?Sarthak Kadam?.
        </p>
        <a
          href={shareUrl}
          style={{
            display: "inline-block",
            background: "#25D366",
            color: "#0b0f19",
            fontWeight: 700,
            padding: "0.875rem 1.25rem",
            borderRadius: 10,
            textDecoration: "none",
          }}
        >
          Open WhatsApp with ?{MESSAGE}?
        </a>
        <div style={{ marginTop: "1rem", fontSize: "0.9rem", opacity: 0.7 }}>
          {redirected ? "Redirect attempted." : "Preparing redirect?"}
        </div>
      </div>
    </main>
  );
}
