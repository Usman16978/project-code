"use client";

import HeroArticleSlider from "@/components/HeroArticleSlider";

const HERO_IMG =
  "https://frenify.com/work/envato/frenify/wp/mokify/1/wp-content/uploads/2025/11/01.jpg";

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export default function HeroSection({
  today,
}: {
  today: { day: string; month: string; year: number };
}) {
  return (
    <section className="hero_section">
      <div
        className="hero_bg_img"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
        aria-hidden
      />
      <div className="container">
        <div className="hero_inner">
          <div className="hero_left">
            <h1 className="hero_main_title">
              <a href="/" className="hero_main_title_link">
                <span className="hero_title_part1">The Year&apos;s Most Inspiring</span>
                <span className="hero_title_part2">Celebrity Transformations</span>
              </a>
            </h1>
            <div className="hero_left_row">
              <HeroArticleSlider />
              <p className="hero_excerpt">
                From health overhauls to mindset shifts, these stars embraced
                change and came out stronger. Their stories prove that growth
                is always in style.
              </p>
            </div>
          </div>
          <div className="hero_right">
            <div className="hero_right_img_wrap">
              <img
                loading="lazy"
                decoding="async"
                width={1200}
                height={1200}
                src={HERO_IMG}
                alt=""
                className="hero_right_img attachment-full size-full wp-post-image"
              />
              <div className="hero_right_overlay" aria-hidden />
            </div>
            <a href="#" className="hero_readmore_circle" aria-label="Read more">
              <span className="hero_readmore_outer" aria-hidden />
              <span className="hero_readmore_outer_small" aria-hidden />
              <span className="hero_readmore_ring" aria-hidden />
              <span className="hero_readmore_text_rotator" aria-hidden>
                <svg width="200" height="200" viewBox="0 0 200 200" className="hero_readmore_svg" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <path id="circlePath" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" fill="none" />
                  </defs>
                  <text fill="#fff" fontFamily="sans-serif" fontSize="11" fontWeight="700">
                    <textPath href="#circlePath" startOffset="0%">READ MORE</textPath>
                    <textPath href="#circlePath" startOffset="25%">READ MORE</textPath>
                    <textPath href="#circlePath" startOffset="50%">READ MORE</textPath>
                    <textPath href="#circlePath" startOffset="75%">READ MORE</textPath>
                  </text>
                </svg>
              </span>
              <span className="hero_readmore_inner" aria-hidden>
                <span className="hero_readmore_arrow">
                  <ArrowUpRight />
                </span>
              </span>
            </a>
            <div className="hero_date_box">
              <span className="day">{today.day}</span>
              <span className="rest">{today.month} {today.year} //</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
