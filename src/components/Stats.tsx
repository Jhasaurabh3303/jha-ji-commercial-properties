export default function Stats() {
  return (
    <section
      style={{
        background: "#171717",
        color: "white",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          gap: "30px",
          textAlign: "center",
        }}
      >
        <div>
          <h2 style={{ color: "#d4af37", fontSize: "40px" }}>30+</h2>
          <p>Commercial Shops</p>
        </div>

        <div>
          <h2 style={{ color: "#d4af37", fontSize: "40px" }}>24×7</h2>
          <p>Prime Location</p>
        </div>

        <div>
          <h2 style={{ color: "#d4af37", fontSize: "40px" }}>100%</h2>
          <p>Road Facing</p>
        </div>

        <div>
          <h2 style={{ color: "#d4af37", fontSize: "40px" }}>✔</h2>
          <p>Parking Available</p>
        </div>
      </div>
    </section>
  );
}