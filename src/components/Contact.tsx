"use client";

import { useState } from "react";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaUser,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    business: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!form.phone.trim()) {
      alert("Please enter your phone number.");
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(form.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    const whatsappMessage = `🏢 *Jha Ji Commercial Properties*

👤 Name: ${form.name}

📞 Phone: ${form.phone}

🏪 Business Type: ${
      form.business || "Not Mentioned"
    }

📝 Message:
${form.message || "No message"}

I am interested in renting a commercial property. Please contact me.`;

    window.open(
      `https://wa.me/919431636417?text=${encodeURIComponent(
        whatsappMessage
      )}`,
      "_blank"
    );

    setForm({
      name: "",
      phone: "",
      business: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      style={{
        background: "#111",
        padding: "90px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
          gap: "35px",
        }}
      >
        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={cardStyle}
        >
          <h2
            style={{
              color: "#d4af37",
              marginBottom: "25px",
            }}
          >
            Contact Details
          </h2>

          <Info
            icon={<FaUser color="#d4af37" />}
            title="Owner"
            value="Guddu Jha"
          />

          <Info
            icon={<FaPhoneAlt color="#d4af37" />}
            title="Phone"
            value="+91 9431636417"
          />

          <div
            style={{
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
              marginBottom: "25px",
            }}
          >
            <FaMapMarkerAlt color="#d4af37" />

            <div style={{ color: "#ddd" }}>
              <strong>Address</strong>
              <br />
              Basauli Chowk,
              <br />
              Rahika,
              <br />
              Madhubani Road,
              <br />
              Madhubani, Bihar
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
            }}
          >
            <a href="tel:9431636417" style={callBtn}>
              <FaPhoneAlt />
              Call Now
            </a>

            <a
              href="https://wa.me/919431636417"
              target="_blank"
              rel="noopener noreferrer"
              style={whatsappBtn}
            >
              <FaWhatsapp />
              WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Right */}

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={cardStyle}
        >
          <h2
            style={{
              color: "#d4af37",
              marginBottom: "25px",
            }}
          >
            Send Inquiry
          </h2>

          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="business"
            placeholder="Business Type"
            value={form.business}
            onChange={handleChange}
            style={inputStyle}
          />

          <textarea
            name="message"
            rows={5}
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            style={{
              ...inputStyle,
              resize: "vertical",
            }}
          />

          <button type="submit" style={submitBtn}>
            <FaWhatsapp />
            Send Inquiry on WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Info({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        marginBottom: "20px",
        color: "#ddd",
      }}
    >
      {icon}

      <div>
        <strong>{title}</strong>
        <br />
        {value}
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#1b1b1b",
  padding: "35px",
  borderRadius: "20px",
  border: "1px solid rgba(212,175,55,.25)",
} as const;

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "18px",
  background: "#222",
  border: "1px solid #333",
  color: "#fff",
  borderRadius: "10px",
  outline: "none",
  fontSize: "16px",
} as const;

const submitBtn = {
  width: "100%",
  background: "#25D366",
  color: "#fff",
  border: "none",
  padding: "16px",
  borderRadius: "10px",
  fontWeight: 700,
  fontSize: "16px",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
} as const;

const callBtn = {
  background: "#d4af37",
  color: "#000",
  padding: "14px 22px",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontWeight: 700,
  textDecoration: "none",
} as const;

const whatsappBtn = {
  background: "#25D366",
  color: "#fff",
  padding: "14px 22px",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontWeight: 700,
  textDecoration: "none",
} as const;