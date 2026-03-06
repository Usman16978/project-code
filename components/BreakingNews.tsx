"use client";

import Link from "next/link";

const BASE =
  "https://frenify.com/work/envato/frenify/wp/mokify/1/wp-content/uploads/2025/11";

const BREAKING_POSTS = [
  {
    img: `${BASE}/6756345323-150x150.jpg`,
    title: "When Celebrities Surprise Fans With Kind Gestures",
    href: "#",
    date: "05",
    month: "Nov",
  },
  {
    img: `${BASE}/45645443745-150x150.jpg`,
    title: "Romantic Escapes Celebrities Swear By This Winter",
    href: "#",
    date: "05",
    month: "Nov",
  },
  {
    img: `${BASE}/45654645632-150x150.jpg`,
    title: "Exclusive Peek Into Harper Wilde's Designer Closet",
    href: "#",
    date: "05",
    month: "Nov",
  },
  {
    img: `${BASE}/56756535345-150x150.jpg`,
    title: "The Night Everyone Fell In Love With Zara Lee",
    href: "#",
    date: "05",
    month: "Nov",
  },
  {
    img: `${BASE}/65475633456-150x150.jpg`,
    title: "Inside The Trend Of Celebrity-Owned Beauty Brands",
    href: "#",
    date: "05",
    month: "Nov",
  },
  {
    img: `${BASE}/65754356543-150x150.jpg`,
    title: "Iconic Celebrity Transformations That Shocked Fans",
    href: "#",
    date: "05",
    month: "Nov",
  },
];

function FlameIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="fn__isvg fn__isvg-hot"
      aria-hidden
    >
      <path d="M12 23c3.866 0 7-3.134 7-7 0-2.5-2-4.5-4-6.5 0 2-1.5 3.5-3.5 4.5C9.5 16 8 14 8 11c0-1.5.5-2.5 1.5-3.5L12 4l2.5 3.5c1 1 1.5 2 1.5 3.5 0 3-1.5 5-3.5 6.5 2 2 4 4 4 6.5 0 3.866-3.134 7-7 7z" />
    </svg>
  );
}

function ArrowRightUpIcon() {
  return (
    <i className="fn__isvg fn__isvg-right-up" aria-hidden>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </i>
  );
}

const MARQUEE_ITEMS = Array(10).fill("BREAKING");

function ArticleCard({
  post,
}: {
  post: { img: string; title: string; href: string; date: string; month: string };
}) {
  return (
    <article className="epsilon__item" itemScope itemType="https://schema.org/Article">
      <div className="blog__image">
        <Link href={post.href} aria-label={post.title}>
          <img
            loading="lazy"
            decoding="async"
            width={150}
            height={150}
            src={post.img}
            className="attachment-thumbnail size-thumbnail wp-post-image"
            alt=""
          />
        </Link>
      </div>
      <div className="epsilon_right">
        <div className="title_holder">
          <div className="title">
            <h3 className="fn__title">
              <Link href={post.href} aria-label={post.title}>
                {post.title}
              </Link>
            </h3>
          </div>
          <time className="fn__date2" dateTime="2025-11-05">
            <span className="date" aria-label="Date">{post.date}</span>
            <span className="month" aria-label="Month">{post.month}</span>
          </time>
        </div>
        <span className="icon_holder">
          <ArrowRightUpIcon />
        </span>
      </div>
    </article>
  );
}

export default function BreakingNews() {
  return (
    <section className="breaking_news_parent">
      <div className="container">
        <div className="fn__w_posts">
          <div className="fn__widget_posts_epsilon ready">
            <div className="heading_item">
              <div className="heading_item_in">
                <span className="icon">
                  <FlameIcon />
                </span>
                <p className="desc">
                  Stay updated with the latest breaking stories and trending headlines.
                </p>
                <h4 className="item_title">Breaking News</h4>
                <div className="fn__small_marquee">
                  <div className="marquee_items marquee_top">
                    <div className="marquee_track marquee_track_top">
                      <div className="js_marquee_inner">
                        {MARQUEE_ITEMS.map((word, i) => (
                          <span key={`t1-${i}`} className="marquee_item">{word}</span>
                        ))}
                        {MARQUEE_ITEMS.map((word, i) => (
                          <span key={`t2-${i}`} className="marquee_item">{word}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="marquee_items marquee_bottom">
                    <div className="marquee_track marquee_track_bottom">
                      <div className="js_marquee_inner">
                        {MARQUEE_ITEMS.map((word, i) => (
                          <span key={`b1-${i}`} className="marquee_item">{word}</span>
                        ))}
                        {MARQUEE_ITEMS.map((word, i) => (
                          <span key={`b2-${i}`} className="marquee_item">{word}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="epsilon_posts">
              <div className="epsilon_posts_row epsilon_posts_row_1">
                <div className="epsilon_posts_track">
                  {[...BREAKING_POSTS, ...BREAKING_POSTS].map((post, i) => (
                    <ArticleCard key={`row1-${post.href}-${i}`} post={post} />
                  ))}
                </div>
              </div>
              <div className="epsilon_posts_row epsilon_posts_row_2">
                <div className="epsilon_posts_track epsilon_posts_track_reverse">
                  {[...BREAKING_POSTS, ...BREAKING_POSTS].map((post, i) => (
                    <ArticleCard key={`row2-${post.href}-${i}`} post={post} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
