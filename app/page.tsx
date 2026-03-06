import HeroSection from "@/components/HeroSection";
import BreakingNews from "@/components/BreakingNews";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function getTodayDate() {
  const d = new Date();
  return {
    day: d.getDate().toString().padStart(2, "0"),
    month: MONTHS[d.getMonth()],
    year: d.getFullYear(),
  };
}

export default function Home() {
  const today = getTodayDate();
  return (
    <main className="min-h-screen bg-[#0d0d0d]">
      <HeroSection today={today} />
      <BreakingNews />

      {/* Advertisement section — after Breaking News parent block */}
      <section className="ad_section">
        <div className="container">
          <h3 className="ad_title">Advertisement</h3>
          <a href="#" className="ad_link" aria-label="Advertisement">
            <img
              loading="lazy"
              decoding="async"
              src="https://frenify.com/work/envato/frenify/wp/mokify/1/wp-content/uploads/2025/11/ad1.jpg"
              width={970}
              height={250}
              alt=""
              className="ad_img"
            />
          </a>
          <h3 className="ad_title">Advertisement</h3>
        </div>
      </section>
    </main>
  );
}
