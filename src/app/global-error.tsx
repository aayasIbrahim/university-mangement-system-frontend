"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>Something went wrong | Crestmont University</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4f8f5",
          color: "#18372e",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "36rem",
            padding: "1.5rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              borderRadius: "1.5rem",
              border: "1px solid #dce5df",
              background: "#ffffff",
              padding: "2.5rem 1.5rem",
              boxShadow: "0 20px 45px rgba(21, 59, 47, 0.08)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                display: "inline-grid",
                placeItems: "center",
                width: "3.25rem",
                height: "3.25rem",
                borderRadius: "1rem",
                background: "#fef2f2",
                color: "#b91c1c",
                fontSize: "1.5rem",
                fontWeight: 700,
              }}
            >
              !
            </span>
            <p
              style={{
                margin: "1.75rem 0 0",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#176b5b",
              }}
            >
              Crestmont University
            </p>
            <h1
              style={{
                margin: "0.65rem 0 0",
                fontSize: "1.75rem",
                lineHeight: 1.2,
              }}
            >
              Something went wrong
            </h1>
            <p
              style={{
                margin: "0.85rem auto 0",
                maxWidth: "26rem",
                fontSize: "0.9rem",
                lineHeight: 1.65,
                color: "#52625c",
              }}
            >
              A critical error prevented the application from starting. Please
              try again, or reload the homepage.
            </p>
            <div
              style={{
                marginTop: "1.75rem",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "0.75rem",
              }}
            >
              <button
                type="button"
                onClick={() => retry()}
                style={{
                  height: "2.75rem",
                  padding: "0 1.25rem",
                  borderRadius: "0.75rem",
                  border: "none",
                  background: "#176b5b",
                  color: "#ffffff",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Try again
              </button>
              <a
                href="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  height: "2.75rem",
                  padding: "0 1.25rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  color: "#334155",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Back to home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
