"use client";

import Link from "next/link";
import { useState } from "react";

const LOGO_SRC =
  "https://frenify.com/work/envato/frenify/wp/mokify/1/wp-content/themes/mokify/framework/img/logo/logo.png";

function ChevronIcon() {
  return <i className="fn__isvg fn__isvg-svg__arrow_4" aria-hidden />;
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mobile_nav_chevron" aria-hidden>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: 18, height: 18 }}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: 14, height: 14 }}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="hamburger_svg" aria-hidden>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header_in">
            <div className="ht_left">
              <div className="ht_left_item fn__logo">
                <Link href="/">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={LOGO_SRC}
                    alt="Mokify logo"
                    width={120}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="header_logo_img"
                  />
                </Link>
              </div>
              <button
                type="button"
                className="fn__search_btn fn__search_btn_desktop"
                aria-label="Open Searchbar"
              >
                <SearchIcon />
              </button>
            </div>
            <div className="ht_middle">
              <nav className="mokify_fn_nav">
                <ul id="menu-main-menu-1" className="mokify_fn_main_nav">
                  <li className="menu-item menu-item-home current-menu-item">
                    <Link href="/"><span>Home</span></Link>
                  </li>
                  <li className="menu-item menu-item-has-children has-category-megamenu">
                    <Link href="#">
                      <span>Celebrities <ChevronIcon /></span>
                    </Link>
                    <div className="fn__category_mmenu">
                      <div className="megamenu-inner">
                        <ul className="sub-menu">
                          <li><Link href="#"><span>Romance</span></Link></li>
                          <li><Link href="#"><span>Music</span></Link></li>
                          <li><Link href="#"><span>Trends</span></Link></li>
                          <li><Link href="#"><span>Movies</span></Link></li>
                        </ul>
                      </div>
                    </div>
                  </li>
                  <li className="menu-item">
                    <Link href="#"><span>Beauty</span></Link>
                  </li>
                  <li className="menu-item">
                    <Link href="#"><span>Fashion</span></Link>
                  </li>
                  <li className="menu-item menu-item-has-children has-megamenu">
                    <Link href="#">
                      <span>Features <ChevronIcon /></span>
                    </Link>
                    <div className="fn__megamenu">
                      <div className="megamenu-inner">
                        <ul className="sub-menu">
                          <li><Link href="#"><span>Trending Now</span></Link></li>
                          <li><Link href="#"><span>Celebrities</span></Link></li>
                          <li><Link href="#"><span>Lifestyle &amp; Style</span></Link></li>
                          <li><Link href="#"><span>Exclusive</span></Link></li>
                        </ul>
                      </div>
                    </div>
                  </li>
                  <li className="menu-item menu-item-has-children">
                    <Link href="#">
                      <span>Pages <ChevronIcon /></span>
                    </Link>
                    <ul className="sub-menu">
                      <li><Link href="#"><span>Gallery Post</span></Link></li>
                      <li><Link href="#"><span>Video Post</span></Link></li>
                      <li><Link href="#"><span>Blog Page</span></Link></li>
                      <li><Link href="#"><span>404 Page</span></Link></li>
                    </ul>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="ht_right">
              <Link
                className="fn__readmore_btn only_border light"
                href="#"
              >
                <span className="text"><span>Purchase Now</span></span>
                <span className="icon"><ArrowUpRightIcon /></span>
              </Link>
              <button
                type="button"
                className="header_arrow_btn"
                aria-label="Open link"
              >
                <ArrowUpRightIcon />
              </button>
              <button
                type="button"
                className="header_hamburger_btn"
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen ? "true" : "false"}
                onClick={() => setMobileMenuOpen(true)}
              >
                <HamburgerIcon />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay – shown on click (first image style) */}
      <div
        className={`mobile_nav_overlay ${mobileMenuOpen ? "is_open" : ""}`}
        aria-hidden={mobileMenuOpen ? "false" : "true"}
        onClick={() => setMobileMenuOpen(false)}
        role="button"
        tabIndex={-1}
        aria-label="Close menu"
      >
        <div className="mobile_nav_inner" onClick={(e) => e.stopPropagation()}>
          <div className="mobile_nav_header">
            <Link href="/" className="mobile_nav_logo" onClick={() => setMobileMenuOpen(false)}>
              <span className="mobile_nav_logo_m">M</span>
              <span className="mobile_nav_logo_text">okify</span>
            </Link>
            <button
              type="button"
              className="mobile_nav_close"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>
          <hr className="mobile_nav_divider" />
          <nav className="mobile_nav_list">
            <Link href="/" className="mobile_nav_item" onClick={() => setMobileMenuOpen(false)}>
              <span>Home</span>
            </Link>
            <Link href="#" className="mobile_nav_item mobile_nav_item_has_children" onClick={() => setMobileMenuOpen(false)}>
              <span>Celebrities</span>
              <ChevronDownIcon />
            </Link>
            <Link href="#" className="mobile_nav_item" onClick={() => setMobileMenuOpen(false)}>
              <span>Beauty</span>
            </Link>
            <Link href="#" className="mobile_nav_item" onClick={() => setMobileMenuOpen(false)}>
              <span>Fashion</span>
            </Link>
            <Link href="#" className="mobile_nav_item mobile_nav_item_has_children" onClick={() => setMobileMenuOpen(false)}>
              <span>Features</span>
              <ChevronDownIcon />
            </Link>
            <Link href="#" className="mobile_nav_item mobile_nav_item_has_children" onClick={() => setMobileMenuOpen(false)}>
              <span>Pages</span>
              <ChevronDownIcon />
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
