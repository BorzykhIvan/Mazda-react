// src/components/ArrowButtons.jsx
import { useEffect, useState } from "react";

export default function ArrowButtons() {
  const [showUp, setShowUp] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowUp(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Кнопка "вверх" — используем тот же id, который есть в твоём CSS */}
      <div
        id="button-up"
        onClick={scrollToTop}
        // display управляем через inline, чтобы CSS :hover и трансформации работали
        style={{ display: showUp ? "block" : "none", cursor: "pointer" }}
        aria-hidden={!showUp}
      >
        <img src="/images/Group%208.svg" alt="arrow up" />
      </div>
    </>
  );
}
