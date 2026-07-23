"use client";

import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function FloatingButtons() {
  return (
    <>
      {/* WhatsApp */}
      <a
        href="https://wa.me/919431636417"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "fixed",
          bottom: "95px",
          right: "25px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#25D366",
          color: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "28px",
          textDecoration: "none",
          boxShadow: "0 8px 20px rgba(0,0,0,.35)",
          zIndex: 9999,
          transition: "0.3s",
        }}
      >
        <FaWhatsapp />
      </a>

      {/* Call */}
      <a
        href="tel:9431636417"
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#d4af37",
          color: "#000",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          textDecoration: "none",
          boxShadow: "0 8px 20px rgba(0,0,0,.35)",
          zIndex: 9999,
          transition: "0.3s",
        }}
      >
        <FaPhoneAlt />
      </a>
    </>
  );
}