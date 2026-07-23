"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Image
        src="/images/official.jpg"
        alt="Jha Ji Commercial Properties"
        fill
        priority
        style={{
          objectFit: "cover",
          transform: "scale(1.05)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.72))",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "120px 20px 70px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            maxWidth: "700px",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "10px 18px",
              borderRadius: "40px",
              background: "rgba(212,175,55,.15)",
              color: "#d4af37",
              border: "1px solid rgba(212,175,55,.35)",
              marginBottom: "20px",
              fontWeight: 600,
            }}
          >
            Premium Commercial Property
          </div>

          <h1
            style={{
              fontSize: "clamp(38px,6vw,72px)",
              color: "#fff",
              lineHeight: 1.1,
              fontWeight: 800,
              marginBottom: "20px",
            }}
          >
            Jha Ji
            <br />
            Commercial Properties
          </h1>

          <p
            style={{
              color: "#e5e5e5",
              fontSize: "clamp(16px,2vw,20px)",
              lineHeight: 1.8,
              maxWidth: "650px",
              marginBottom: "35px",
            }}
          >
            Premium Commercial Shops & Rooms available for rent at
            Basauli Chowk, Rahika, Madhubani Road, Bihar.
            Perfect for Kirana Store, Medical Shop, Office,
            Gym, Salon, Cafe and many more businesses.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "35px",
            }}
          >
            <a
              href="tel:9431636417"
              style={{
                background: "#d4af37",
                color: "#000",
                padding: "15px 28px",
                borderRadius: "12px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FaPhoneAlt />
              Call Now
            </a>

            <a
              href="https://wa.me/919431636417"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#25D366",
                color: "#fff",
                padding: "15px 28px",
                borderRadius: "12px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FaWhatsapp />
              WhatsApp
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(150px,1fr))",
              gap: "14px",
              maxWidth: "700px",
              marginBottom: "30px",
            }}
          >
            {[
              "30+ Shops",
              "Road Facing",
              "Parking",
              "Prime Location",
            ].map((item) => (
              <div
                key={item}
                style={{
                  background: "rgba(255,255,255,.08)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,.12)",
                  borderRadius: "12px",
                  textAlign: "center",
                  padding: "15px",
                  color: "#fff",
                  fontWeight: 600,
                }}
              >
                {item}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              color: "#d4af37",
              fontSize: "18px",
              flexWrap: "wrap",
            }}
          >
            <FaMapMarkerAlt />
            Basauli Chowk, Rahika, Madhubani, Bihar
          </div>
        </motion.div>
      </div>
    </section>
  );
}