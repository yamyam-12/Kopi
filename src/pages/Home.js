import React from "react";

const heroImage =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80";

export default function Home() {
  return (
    <section id="home" className="intro">
      {/* Hero image as an <img> so we can control object-position precisely */}
      <img src={heroImage} alt="Coffee" className="intro-bg" />

      <div className="intro-overlay">
        <div className="intro-content">
          <h1>KAPE?</h1>
          <p className="tagline">Kasi Deserve Mo!</p>
        </div>
      </div>
    </section>
  );
}
