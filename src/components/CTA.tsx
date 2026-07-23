export default function CTA() {
  return (
    <section
      style={{
        background: "#0f0f0f",
        color: "white",
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          color: "#d4af37",
          marginBottom: "15px",
        }}
      >
        Looking for a Commercial Shop?
      </h2>

      <p
        style={{
          fontSize: "18px",
          color: "#cccccc",
          marginBottom: "30px",
        }}
      >
        Contact us today and book your shop at a prime location.
      </p>

      <a
        href="tel:9431636417"
        style={{
          background: "#d4af37",
          color: "#000",
          padding: "15px 30px",
          borderRadius: "8px",
          fontWeight: "bold",
          marginRight: "15px",
        }}
      >
        📞 Call Now
      </a>

      <a
        href="https://wa.me/919431636417"
        target="_blank"
        rel="noreferrer"
        style={{
          background: "#25D366",
          color: "#fff",
          padding: "15px 30px",
          borderRadius: "8px",
          fontWeight: "bold",
        }}
      >
        💬 WhatsApp
      </a>
    </section>
  );
}