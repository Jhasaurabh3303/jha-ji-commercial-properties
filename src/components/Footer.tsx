"use client";

import Image from "next/image";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#080808",
        color: "#fff",
        padding: "70px 20px 25px",
        borderTop: "1px solid rgba(212,175,55,.18)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "45px",
        }}
      >
        {/* Logo & About */}

        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "18px",
            }}
          >
            <Image
              src="/images/logo.png"
              alt="Jha Ji Commercial Properties"
              width={70}
              height={70}
              priority
              style={{
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />

            <div>
              <h2
                style={{
                  color: "#d4af37",
                  fontSize: "24px",
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                Jha Ji
              </h2>

              <p
                style={{
                  color: "#fff",
                  margin: "5px 0 0",
                  fontSize: "14px",
                  letterSpacing: "1px",
                }}
              >
                Commercial Properties
              </p>
            </div>
          </div>

          <p
            style={{
              color: "#bdbdbd",
              lineHeight: 1.9,
            }}
          >
            Premium commercial shops and business spaces available for rent at
            Basauli Chowk, Rahika, Madhubani Road, Madhubani, Bihar. Perfect for
            shops, showrooms, offices and growing businesses.
          </p>
        </div>

        {/* Contact */}

        <div>
          <h3
            style={{
              color: "#d4af37",
              marginBottom: "22px",
            }}
          >
            Contact Us
          </h3>

          <div style={itemStyle}>
            <FaPhoneAlt color="#d4af37" />

            <a href="tel:9431636417" style={linkStyle}>
              +91 9431636417
            </a>
          </div>

          <div style={itemStyle}>
            <FaWhatsapp color="#25D366" />

            <a
              href="https://wa.me/919431636417"
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle}
            >
              Chat on WhatsApp
            </a>
          </div>

          <div
            style={{
              ...itemStyle,
              alignItems: "flex-start",
            }}
          >
            <FaMapMarkerAlt
              color="#d4af37"
              style={{ marginTop: 4 }}
            />

            <span style={{ color: "#cfcfcf", lineHeight: 1.8 }}>
              Basauli Chowk
              <br />
              Rahika
              <br />
              Madhubani Road
              <br />
              Madhubani, Bihar
            </span>
          </div>
        </div>

        {/* Quick Links */}

        <div>
          <h3
            style={{
              color: "#d4af37",
              marginBottom: "22px",
            }}
          >
            Quick Links
          </h3>

          <div style={linksContainer}>
            <FooterLink href="#">Home</FooterLink>

            <FooterLink href="#gallery">Gallery</FooterLink>

            <FooterLink href="#contact">Contact</FooterLink>

            <FooterLink href="#location">Location</FooterLink>
          </div>
        </div>
      </div>

      <hr
        style={{
          margin: "45px 0 25px",
          borderColor: "#222",
        }}
      />

      <p
        style={{
          textAlign: "center",
          color: "#888",
          fontSize: "15px",
          lineHeight: 1.8,
        }}
      >
        © {new Date().getFullYear()} Jha Ji Commercial Properties. All Rights
        Reserved.
      </p>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      style={{
        color: "#d0d0d0",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        transition: "0.3s",
      }}
    >
      <FaArrowRight
        color="#d4af37"
        size={12}
      />
      {children}
    </a>
  );
}

const itemStyle = {
  display: "flex",
  gap: "12px",
  marginBottom: "18px",
  color: "#cfcfcf",
  lineHeight: 1.8,
} as const;

const linkStyle = {
  color: "#cfcfcf",
  textDecoration: "none",
} as const;

const linksContainer = {
  display: "flex",
  flexDirection: "column" as const,
  gap: "16px",
};