"use client";

import { motion } from "framer-motion";
import {
  FaStore,
  FaRoad,
  FaCar,
  FaShieldAlt,
  FaBolt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const facilities = [
  {
    icon: <FaStore />,
    title: "30+ Commercial Shops",
    desc: "Spacious shops suitable for kirana, medical, salon, office, gym and many other businesses.",
  },
  {
    icon: <FaRoad />,
    title: "Main Road Facing",
    desc: "Excellent visibility and direct access from the main road for maximum customer reach.",
  },
  {
    icon: <FaCar />,
    title: "Parking Space",
    desc: "Comfortable parking facility available for customers and business owners.",
  },
  {
    icon: <FaBolt />,
    title: "24×7 Electricity",
    desc: "Reliable electricity connection for uninterrupted business operations.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Safe Environment",
    desc: "Well-connected and secure commercial location for all kinds of businesses.",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Prime Location",
    desc: "Basauli Chowk, Rahika, Madhubani Road, Madhubani, Bihar.",
  },
];

export default function Facilities() {
  return (
    <section
      style={{
        background: "#0b0b0b",
        padding: "90px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1250px",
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
          Why Choose Our Property?
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#bdbdbd",
            fontSize: "18px",
            marginBottom: "55px",
          }}
        >
          Premium commercial spaces with modern facilities for every business.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "25px",
          }}
        >
          {facilities.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: "#171717",
                borderRadius: "18px",
                padding: "35px 25px",
                border: "1px solid rgba(212,175,55,.25)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  color: "#d4af37",
                  fontSize: "38px",
                  marginBottom: "18px",
                }}
              >
                {item.icon}
              </div>

              <h3
                style={{
                  color: "#fff",
                  fontSize: "22px",
                  marginBottom: "12px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#bdbdbd",
                  lineHeight: "1.8",
                }}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}