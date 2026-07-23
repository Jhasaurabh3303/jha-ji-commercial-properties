"use client";

import Image from "next/image";
import { useState } from "react";
import { FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          background: "rgba(0,0,0,.75)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(212,175,55,.15)",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "14px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}

          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              textDecoration: "none",
            }}
          >
            <Image
              src="/images/logo.png"
              alt="Jha Ji Commercial Properties"
              width={55}
              height={55}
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
                  fontSize: "22px",
                  lineHeight: 1.1,
                  fontWeight: 700,
                }}
              >
                Jha Ji
              </h2>

              <p
                style={{
                  color: "#fff",
                  fontSize: "13px",
                  letterSpacing: "1px",
                }}
              >
                Commercial Properties
              </p>
            </div>
          </a>

          {/* Desktop Menu */}

          <div
            className="desktopMenu"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            <NavLink href="#">Home</NavLink>
            <NavLink href="#gallery">Gallery</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <NavLink href="#location">Location</NavLink>

            <a
              href="tel:9431636417"
              style={{
                background: "#d4af37",
                color: "#000",
                padding: "12px 18px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              <FaPhoneAlt />
              Call Now
            </a>
          </div>

          {/* Mobile Button */}

          <button
            className="menuBtn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: "28px",
              cursor: "pointer",
            }}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}

        {menuOpen && (
          <div
            style={{
              background: "#111",
              padding: "25px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <MobileLink href="#" onClick={closeMenu}>
              Home
            </MobileLink>

            <MobileLink href="#gallery" onClick={closeMenu}>
              Gallery
            </MobileLink>

            <MobileLink href="#contact" onClick={closeMenu}>
              Contact
            </MobileLink>

            <MobileLink href="#location" onClick={closeMenu}>
              Location
            </MobileLink>

            <a
              href="tel:9431636417"
              onClick={closeMenu}
              style={{
                marginTop: "10px",
                background: "#d4af37",
                color: "#000",
                textDecoration: "none",
                textAlign: "center",
                padding: "14px",
                borderRadius: "10px",
                fontWeight: 700,
              }}
            >
              📞 Call Now
            </a>
          </div>
        )}
      </nav>

      <style jsx>{`
        @media (max-width: 900px) {
          .desktopMenu {
            display: none !important;
          }

          .menuBtn {
            display: block !important;
          }
        }

        @media (max-width: 600px) {
          h2 {
            font-size: 18px !important;
          }

          p {
            font-size: 11px !important;
          }
        }
      `}</style>
    </>
  );
}

function NavLink({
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
        color: "#fff",
        textDecoration: "none",
        fontWeight: 500,
        transition: ".3s",
      }}
    >
      {children}
    </a>
  );
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      style={{
        color: "#fff",
        textDecoration: "none",
        fontSize: "18px",
      }}
    >
      {children}
    </a>
  );
}