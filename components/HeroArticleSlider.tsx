"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const BASE =
  "https://frenify.com/work/envato/frenify/wp/mokify/1/wp-content/uploads/2025/11";

const SLIDES = [
  {
    img: `${BASE}/02-1024x855.jpg`,
    title: "Behind The Music With Daniel Cross And Friends",
    href: "#",
  },
  {
    img: `${BASE}/56756535345-300x300.jpg`,
    title: "Celebrity Siblings Taking Over The Spotlight Together",
    href: "#",
  },
  {
    img: `${BASE}/456456434254-300x300.jpg`,
    title: "Exclusive Peek Into Harper Wilde's Designer Closet",
    href: "#",
  },
];

function RightUpIcon() {
  return (
    <i className="fn__isvg fn__isvg-right-up" aria-hidden>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fn__right_up_svg"
      >
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </i>
  );
}

type HeroArticleSliderProps = {
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
};

export default function HeroArticleSlider({
  currentIndex,
  onIndexChange,
}: HeroArticleSliderProps = {}) {
  const [internalIndex, setInternalIndex] = useState(0);
  const isControlled =
    currentIndex !== undefined && typeof onIndexChange === "function";
  const index = isControlled ? currentIndex! : internalIndex;
  const setIndex = onIndexChange ?? setInternalIndex;

  useEffect(() => {
    if (isControlled) return;
    const id = setInterval(() => {
      setInternalIndex((i) => (i + 1) % SLIDES.length);
    }, 10000);
    return () => clearInterval(id);
  }, [isControlled]);

  const slide = SLIDES[index];

  return (
    <div className="hero_article_slider">
      <article className="fn__article_eta slick-slide hero_article_slide">
        <div className="title_holder">
          <img
            fetchPriority="high"
            decoding="async"
            width={1024}
            height={855}
            src={slide.img}
            alt=""
            className="attachment-large size-large wp-post-image"
          />
        </div>
        <div className="fn__article_sep" aria-hidden />
        <h4 className="post-title">
          <Link href={slide.href} tabIndex={0}>
            {slide.title}
          </Link>
        </h4>
        <div className="fn__read_now">
          <Link
            href={slide.href}
            aria-label={`Read more about ${slide.title}`}
            tabIndex={0}
          >
            <span className="text">Read Now</span>
            <span className="icon">
              <RightUpIcon />
            </span>
          </Link>
        </div>
      </article>
      <div className="hero_dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? "active" : ""}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
          >
            <span />
          </button>
        ))}
      </div>
    </div>
  );
}
