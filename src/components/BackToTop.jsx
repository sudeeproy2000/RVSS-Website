import React, { useEffect, useState } from "react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="
            fixed bottom-6 right-6 z-[9999]
            bg-gradient-to-r from-blue-500 to-indigo-600
            text-white text-xl font-bold
            w-12 h-12 rounded-full
            shadow-lg hover:shadow-2xl
            transition-transform transform hover:scale-110
            flex items-center justify-center
          "
        >
          ↑
        </button>
      )}
    </>
  );
}
