export default function Map() {
  return (
    <section
      id="location"
      style={{
        background: "#0b0b0b",
        padding: "90px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#d4af37",
            fontSize: "42px",
            marginBottom: "15px",
          }}
        >
          Our Location
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#bdbdbd",
            fontSize: "18px",
            marginBottom: "45px",
          }}
        >
          Basauli Chowk, Rahika, Madhubani Road, Madhubani, Bihar
        </p>

        <div
          style={{
            borderRadius: "20px",
            overflow: "hidden",
            border: "2px solid rgba(212,175,55,.25)",
            boxShadow: "0 10px 30px rgba(0,0,0,.35)",
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d7151.841554765274!2d85.9825274421236!3d26.329064684218153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1784805030624!5m2!1sen!2sin"
            width="100%"
            height="500"
            style={{
              border: 0,
            }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}