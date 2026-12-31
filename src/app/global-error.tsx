"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          backgroundColor: "#fafafa",
          color: "#111111",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <main
          style={{
            minHeight: "100svh",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "2rem 7.5%",
          }}
        >
          <p style={{ fontSize: "12px", color: "#4d4d4d", margin: 0 }}>
            Fatal error
          </p>
          <h1
            style={{
              fontSize: "clamp(2rem, 6vw, 4rem)",
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
              margin: "0.75rem 0 0",
            }}
          >
            Something went wrong.
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "#4d4d4d",
              maxWidth: "28rem",
              lineHeight: 1.6,
              margin: "1rem 0 0",
            }}
          >
            The application encountered an unexpected error. Please try reloading
            the page.
          </p>
          <div
            style={{
              marginTop: "2rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                padding: "0.65rem 1.5rem",
                borderRadius: "9999px",
                border: "none",
                backgroundColor: "#111111",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                padding: "0.65rem 1.5rem",
                borderRadius: "9999px",
                border: "1px solid #8c8c8c",
                backgroundColor: "transparent",
                color: "#111111",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
