"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const images = [
  {
    src: "/images/official.jpg",
    title: "Front View",
    desc: "Premium Commercial Complex",
  },
  {
    src: "/images/shop1.jpg",
    title: "Commercial Shops",
    desc: "Spacious Business Units",
  },
  {
    src: "/images/roadstraightview.jpg",
    title: "Road Facing",
    desc: "Excellent Visibility",
  },
  {
    src: "/images/atmsideview.jpg",
    title: "ATM Side",
    desc: "Prime Commercial Spot",
  },
  {
    src: "/images/shopshutter.jpg",
    title: "Shop Entrance",
    desc: "Ready To Occupy",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  const next = () => {
    if (selected === null) return;
    setSelected((selected + 1) % images.length);
  };

  const prev = () => {
    if (selected === null) return;
    setSelected((selected - 1 + images.length) % images.length);
  };

  return (
    <>
      <section
        id="gallery"
        style={{
          background: "#0b0b0b",
          padding: "100px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "1300px",
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              color: "#d4af37",
              textAlign: "center",
              fontSize: "44px",
              marginBottom: "15px",
            }}
          >
            Property Gallery
          </h2>

          <p
            style={{
              color: "#bdbdbd",
              textAlign: "center",
              fontSize: "18px",
              marginBottom: "55px",
            }}
          >
            Explore our premium commercial property.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(320px,1fr))",
              gap: "25px",
            }}
          >
            {images.map((img, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.3,
                }}
                onClick={() => setSelected(index)}
                style={{
                  position: "relative",
                  height: "310px",
                  borderRadius: "20px",
                  overflow: "hidden",
                  cursor: "pointer",
                  border: "1px solid rgba(212,175,55,.25)",
                }}
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  style={{
                    objectFit: "cover",
                    transition: ".5s",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,.9), rgba(0,0,0,.1))",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    bottom: "22px",
                    left: "22px",
                  }}
                >
                  <h3
                    style={{
                      color: "#fff",
                      marginBottom: "6px",
                      fontSize: "24px",
                    }}
                  >
                    {img.title}
                  </h3>

                  <p
                    style={{
                      color: "#d4af37",
                    }}
                  >
                    {img.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected !== null && (          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,.92)",
              zIndex: 99999,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "20px",
            }}
          >
            <button
              onClick={() => setSelected(null)}
              style={{
                position: "absolute",
                top: "25px",
                right: "25px",
                background: "#d4af37",
                border: "none",
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              <FaTimes />
            </button>

            <button
              onClick={prev}
              style={{
                position: "absolute",
                left: "20px",
                background: "#d4af37",
                border: "none",
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                cursor: "pointer",
              }}
            >
              <FaChevronLeft />
            </button>

            <button
              onClick={next}
              style={{
                position: "absolute",
                right: "20px",
                background: "#d4af37",
                border: "none",
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                cursor: "pointer",
              }}
            >
              <FaChevronRight />
            </button>

            <motion.div
              key={selected}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              style={{
                position: "relative",
                width: "90%",
                maxWidth: "1100px",
                height: "75vh",
              }}
            >
              <Image
                src={images[selected].src}
                alt={images[selected].title}
                fill
                style={{
                  objectFit: "contain",
                }}
              />
            </motion.div>

            <div
              style={{
                position: "absolute",
                bottom: "30px",
                textAlign: "center",
              }}
            >
              <h2
                style={{
                  color: "#fff",
                  marginBottom: "8px",
                }}
              >
                {images[selected].title}
              </h2>

              <p
                style={{
                  color: "#d4af37",
                  marginBottom: "10px",
                }}
              >
                {images[selected].desc}
              </p>

              <span
                style={{
                  color: "#bbb",
                }}
              >
                {selected + 1} / {images.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}