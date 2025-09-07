import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Responsive, autoplaying carousel that shows multiple cards per slide on desktop.
 * Tailwind + DaisyUI styles used for cards.
 *
 * Behavior:
 * - Desktop (>=1024px): 4 cards per slide
 * - Tablet (>=768px): 2 cards per slide
 * - Mobile (<768px): 1 card per slide
 *
 * - autoplay interval: 3000ms (change AUTOPLAY_MS)
 * - hover = pause autoplay
 */

export default function RewardRecognitionSlider() {
  const rewards = [
    {
      name: "Best Tech Innovation Award 2023",
      img: "https://img.freepik.com/free-vector/golden-trophy-with-pedestal_1017-33667.jpg",
    },
    {
      name: "Excellence in Customer Service",
      img: "https://img.freepik.com/free-vector/winner-medal-background_1017-30855.jpg",
    },
    {
      name: "Top 50 Fastest Growing Companies",
      img: "https://img.freepik.com/free-vector/abstract-winner-cup-template-design_23-2149226761.jpg",
    },
    {
      name: "Best Workplace Award",
      img: "https://img.freepik.com/free-vector/winner-trophy-with-ribbon_1017-32467.jpg",
    },
    {
      name: "Most Trusted Brand 2024",
      img: "https://img.freepik.com/free-vector/premium-quality-golden-badge_1017-33798.jpg",
    },
    {
      name: "Innovation Leadership",
      img: "https://img.freepik.com/free-vector/winner-badge-template-design_23-2149209497.jpg",
    },
    {
      name: "Global Excellence Award",
      img: "https://img.freepik.com/free-vector/abstract-award-background-template-design_23-2149209209.jpg",
    },
    {
      name: "Top Employer Recognition",
      img: "https://img.freepik.com/free-vector/trophy-icon-symbol_1017-33817.jpg",
    },
  ];

  const AUTOPLAY_MS = 3000;

  // compute cards per slide from window width
  const getCardsPerSlide = () => {
    if (typeof window === "undefined") return 1;
    const w = window.innerWidth;
    if (w >= 1024) return 4;
    if (w >= 768) return 2;
    return 1;
  };

  const [cardsPerSlide, setCardsPerSlide] = useState(getCardsPerSlide);
  const [index, setIndex] = useState(0); // slide index
  const [isHovered, setIsHovered] = useState(false);
  const autoplayRef = useRef(null);

  // update cardsPerSlide on resize
  useEffect(() => {
    const onResize = () => {
      setCardsPerSlide(getCardsPerSlide());
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // build slides grouped by cardsPerSlide
  const slides = useMemo(() => {
    const res = [];
    for (let i = 0; i < rewards.length; i += cardsPerSlide) {
      res.push(rewards.slice(i, i + cardsPerSlide));
    }
    return res;
  }, [cardsPerSlide, rewards]);

  const slidesCount = slides.length || 1;

  // keep index valid if slidesCount changed
  useEffect(() => {
    if (index >= slidesCount) setIndex(0);
  }, [slidesCount, index]);

  // autoplay
  useEffect(() => {
    if (isHovered) return; // pause while hovered
    autoplayRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slidesCount);
    }, AUTOPLAY_MS);
    return () => clearInterval(autoplayRef.current);
  }, [slidesCount, isHovered]);

  const goPrev = () => setIndex((i) => (i - 1 + slidesCount) % slidesCount);
  const goNext = () => setIndex((i) => (i + 1) % slidesCount);
  const goTo = (i) => setIndex(i % slidesCount);

  return (
    <section className="py-16 bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-900 text-white">
      <div className="w-[90%] mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">
          Rewards & Recognitions
        </h2>
        <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
          Celebrating milestones of excellence, innovation, and the trust we’ve
          built with our clients and partners.
        </p>

        {/* Carousel viewport */}
        <div
          className="relative mt-10 overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* slides wrapper */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              width: `${slidesCount * 100}%`,
              transform: `translateX(-${(index * 100) / slidesCount}%)`,
            }}
          >
            {slides.map((slide, sIdx) => (
              <div
                key={sIdx}
                className="px-4"
                style={{
                  width: `${100 / slidesCount}%`,
                }}
              >
                {/* inside slide: show cards in grid equal to cardsPerSlide */}
                <div
                  className="grid gap-6"
                  style={{
                    gridTemplateColumns: `repeat(${cardsPerSlide}, minmax(0, 1fr))`,
                  }}
                >
                  {slide.map((reward, rIdx) => (
                    <div
                      key={rIdx}
                      className="card bg-white text-gray-800 rounded-xl shadow-md p-4 flex flex-col items-center justify-center"
                    >
                      <figure className="px-2 pt-2">
                        <img
                          src={reward.img}
                          alt={reward.name}
                          className="h-36 w-auto object-contain"
                        />
                      </figure>
                      <div className="card-body p-4 items-center text-center">
                        <h3 className="text-lg font-semibold">{reward.name}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* arrows */}
          <button
            aria-label="Previous slide"
            onClick={goPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            style={{ zIndex: 20 }}
          >
            ❮
          </button>
          <button
            aria-label="Next slide"
            onClick={goNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 btn btn-circle bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
            style={{ zIndex: 20 }}
          >
            ❯
          </button>
        </div>

        {/* dots */}
        <div className="flex items-center justify-center gap-3 mt-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-3 w-3 rounded-full transition ${
                i === index ? "bg-cyan-400" : "bg-gray-500/50"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <p className="text-sm text-gray-400 mt-6 md:hidden">
          Swipe / drag to browse
        </p>
      </div>
    </section>
  );
}
