import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b0b0b",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(80px,12vw,140px)",
            color: "#d4af37",
            marginBottom: "10px",
            fontWeight: 800,
          }}
        >
          404
        </h1>

        <h2
          style={{
            fontSize: "clamp(28px,5vw,42px)",
            marginBottom: "18px",
          }}
        >
          Page Not Found
        </h2>

        <p
          style={{
            color: "#bdbdbd",
            lineHeight: 1.8,
            marginBottom: "35px",
            fontSize: "18px",
          }}
        >
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <Link
          href="/"
          style={{
            display: "inline-block",
            background: "#d4af37",
            color: "#000",
            padding: "15px 30px",
            borderRadius: "12px",
            fontWeight: 700,
          }}
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}