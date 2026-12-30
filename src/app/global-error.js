"use client";

// Catches errors thrown inside the root layout (e.g. the header).
// It must render <html> and <body> itself.
export default function GlobalError({ error, reset }) {
  return (
    <html lang="bn">
      <body
        style={{
          margin: 0,
          fontFamily: "sans-serif",
          background: "#f0f5f0",
          color: "#1d271f",
        }}
      >
        <div
          style={{
            maxWidth: 560,
            margin: "0 auto",
            padding: "64px 16px",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: 48 }}>😕</p>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>
            কিছু একটা সমস্যা হয়েছে
          </h1>
          <p style={{ color: "rgba(29,39,31,0.7)" }}>
            দামের তথ্য আনা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: 16,
              height: 40,
              padding: "0 16px",
              borderRadius: 8,
              border: "1px solid #047f39",
              background: "#05893e",
              color: "#f3fbf4",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            আবার চেষ্টা করুন
          </button>
          <p style={{ marginTop: 12, fontSize: 12, color: "#6b7280" }}>
            {error?.message ?? ""}
          </p>
        </div>
      </body>
    </html>
  );
}
