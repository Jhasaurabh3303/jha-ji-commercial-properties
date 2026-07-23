export default function Loading() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b0b0b",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
      }}
    >
      <div
        style={{
          width: "70px",
          height: "70px",
          border: "6px solid rgba(212,175,55,.25)",
          borderTop: "6px solid #d4af37",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />

      <h2
        style={{
          marginTop: "24px",
          color: "#d4af37",
          fontSize: "28px",
          fontWeight: 700,
        }}
      >
        Jha Ji Commercial Properties
      </h2>

      <p
        style={{
          marginTop: "10px",
          color: "#bdbdbd",
          fontSize: "16px",
        }}
      >
        Loading...
      </p>

      <style>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </main>
  );
}