import { Link } from "react-router-dom";
import { photographers } from "../data/photographers";

function avgRating(reviews) {
  return (
    reviews.reduce((s, r) => s + r.rating, 0) /
    reviews.length
  ).toFixed(1);
}

export default function HomePage() {
  return (
    <>
      {/* HERO */}

      <section className="hero">

        <div className="hero-content">

          {/* LEFT */}

          <div>

            <p className="hero-tag">
              📸 PHOTO CONNECT
            </p>

            <h1 className="hero-title">
              Find the Perfect
              <br />
              Photographer
              <br />
              Near You.
            </h1>

            <p className="hero-desc">

              Kết nối bạn với những nhiếp ảnh gia chuyên nghiệp
              quanh khu vực của bạn.

              <br />

              Dễ dàng tìm kiếm theo vị trí, giá cả,
              kinh nghiệm và đánh giá.

            </p>

            <div className="hero-buttons">

              <Link
                to="/tim-tho"
                className="hero-btn-primary"
              >
                🔍 Tìm thợ ngay
              </Link>

              <a
                href="#features"
                className="hero-btn-secondary"
              >
                Khám phá
              </a>

            </div>

          </div>

          {/* RIGHT */}

          <div className="hero-image">

            <img
              src="/images/hero.jpg"
              alt="Hero"
            />

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section id="features" className="features">

<div className="container">

  <div className="section-header">

    <span className="section-badge" style={{color: "#ffffff" }}>
      WHY PHOTO CONNECT?
    </span>

    <h2 style={{color: "#6054d1" }}>
      Everything You Need
      <br />
      To Find The Perfect Photographer
    </h2>

    <p style={{color: "#ffffff" }}>
      Chúng tôi giúp bạn tìm kiếm nhiếp ảnh gia phù hợp
      nhanh chóng, minh bạch và đáng tin cậy.
    </p>

  </div>

  <div className="feature-grid">

    <div className="feature-card purple">

      <div className="feature-icon">
        📍
      </div>

      <h3>
        Nearby Search
      </h3>

      <p>
        Tìm kiếm thợ chụp ảnh gần vị trí của bạn
        chỉ trong vài giây.
      </p>

    </div>

    <div className="feature-card blue">

      <div className="feature-icon">
        📸
      </div>

      <h3>
        Multiple Categories
      </h3>

      <p>
        Wedding, Kỷ yếu, Event,
        Sinh nhật, Couple,
        Fashion...
      </p>

    </div>

    <div className="feature-card orange">

      <div className="feature-icon">
        ⭐
      </div>

      <h3>
        Trusted Reviews
      </h3>

      <p>
        Đánh giá từ khách hàng
        giúp bạn lựa chọn dễ dàng hơn.
      </p>

    </div>

    <div className="feature-card green">

      <div className="feature-icon">
        💰
      </div>

      <h3>
        Compare Prices
      </h3>

      <p>
        So sánh giá theo thời lượng
        và ngân sách mong muốn.
      </p>

    </div>

    <div className="feature-card pink">

      <div className="feature-icon">
        ⚡
      </div>

      <h3>
        Fast Booking
      </h3>

      <p>
        Tiết kiệm thời gian
        với hệ thống tìm kiếm thông minh.
      </p>

    </div>

    <div className="feature-card dark">

      <div className="feature-icon">
        🔒
      </div>

      <h3>
        Safe & Reliable
      </h3>

      <p>
        Thông tin rõ ràng,
        minh bạch và dễ xác minh.
      </p>

    </div>

  </div>

  </div>

</section>

<section className="popular">

  <div className="section-header">

    <span className="section-badge" style={{color: "#ffffff" }}>
      POPULAR PHOTOGRAPHERS
    </span>

    <h2 style={{color: "#6054d1" }}>
      Recommended
      <br />
      Photographers
    </h2>

    <p style={{color: "rgb(255, 255, 255)" }}>
      Những nhiếp ảnh gia được đánh giá cao
      từ cộng đồng Photo Connect.
    </p>

  </div>

  <div className="popular-grid">

    {photographers.slice(0,4).map((p)=>(

      <div
        key={p.id}
        className="popular-card"
      >

        <div className="popular-image">

          {/* Nếu chưa có ảnh thật */}
          <img
            src={`https://picsum.photos/500/400?random=${p.id}`}
            alt={p.fullName}
          />

          <div className="popular-heart">
            ❤
          </div>

        </div>

        <div className="popular-content">

          <h3>
            {p.fullName}
          </h3>

          <p className="popular-location">

            📍 {p.city}

          </p>

          <div className="popular-info">

            <span>

              ⭐ {avgRating(p.reviews)}

            </span>

            <span>

              {p.distanceKm} km

            </span>

          </div>

          <div className="popular-price">

            {p.priceRange}

          </div>

          <Link
            to={`/tho/${p.id}`}
            className="popular-btn"
          >

            Xem chi tiết

          </Link>

        </div>

      </div>

    ))}

  </div>

</section>

<section className="stats">

<div className="container">

<div className="stats-grid">

<div className="stat-card">

<div className="stat-number">

150+

</div>

<div className="stat-title">

Professional
<br/>

Photographers

</div>

</div>

<div className="stat-card">

<div className="stat-number">

8500+

</div>

<div className="stat-title">

Happy
<br/>

Customers

</div>

</div>

<div className="stat-card">

<div className="stat-number">

4.9★

</div>

<div className="stat-title">

Average
<br/>

Rating

</div>

</div>

<div className="stat-card">

<div className="stat-number">

20+

</div>

<div className="stat-title">

Cities

</div>

</div>

</div>

</div>

</section>

<section className="reviews">

<div className="container">

<div className="section-header">

<span className="section-badge" style={{color: "#ffffff" }}>

TESTIMONIALS

</span>

<h2 style={{color: "#6054d1" }}>

What Our Clients Say

</h2>

<p style={{color: "#ffffff" }}>

Những đánh giá từ khách hàng đã sử dụng Photo Connect.

</p>

</div>

<div className="review-grid">

<div className="feature-card">

<div className="review-stars">

⭐⭐⭐⭐⭐

</div>

<p className="review-text">

"Tôi tìm được photographer
chỉ sau vài phút.
Rất chuyên nghiệp."

</p>

<div className="review-user">

<img
src="https://i.pravatar.cc/100?img=32"
className="review-avatar"
/>

<div>

<div className="review-name">

Nguyễn Minh Anh

</div>

<div className="review-type">

Wedding Photoshoot

</div>

</div>

</div>

</div>

<div className="feature-card">

<div className="review-stars">

⭐⭐⭐⭐⭐

</div>

<p className="review-text">

"Website rất dễ sử dụng,
giá rõ ràng và nhiều lựa chọn."

</p>

<div className="review-user">

<img
src="https://i.pravatar.cc/100?img=11"
className="review-avatar"
/>

<div>

<div className="review-name">

Trần Quốc Bảo

</div>

<div className="review-type">

Graduation Photoshoot

</div>

</div>

</div>

</div>

<div className="feature-card">

<div className="review-stars">

⭐⭐⭐⭐⭐

</div>

<p className="review-text">

"Dịch vụ rất tốt.
Tôi chắc chắn sẽ sử dụng lại."

</p>

<div className="review-user">

<img
src="https://i.pravatar.cc/100?img=49"
className="review-avatar"
/>

<div>

<div className="review-name">

Lê Thu Hà

</div>

<div className="review-type">

Family Photoshoot

</div>

</div>

</div>

</div>

</div>

</div>

</section>

    </>
  );
}