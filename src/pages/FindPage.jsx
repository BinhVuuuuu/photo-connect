import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import SearchBanner from "../components/SearchBanner";

import {
  photographers,
} from "../data/photographers";

function avgRating(reviews) {
  return (
    reviews.reduce((s, r) => s + r.rating, 0) /
    reviews.length
  ).toFixed(1);
}

export default function FindPage() {

  const [city, setCity] = useState("Tất cả");
  const [price, setPrice] = useState("Tất cả");
  const [type, setType] = useState("Tất cả");
  const [exp, setExp] = useState("Tất cả");

  const [applied, setApplied] = useState({

    city: "Tất cả",
    price: "Tất cả",
    type: "Tất cả",
    exp: "Tất cả",

  });

  const results = useMemo(() => {

    return photographers.filter((p) => {

      const okCity =
        applied.city === "Tất cả" ||
        p.city === applied.city;

      const okPrice =
        applied.price === "Tất cả" ||
        p.priceRange === applied.price;

      const okType =
        applied.type === "Tất cả" ||
        p.photoTypes.includes(applied.type);

      const okExp =
        applied.exp === "Tất cả" ||
        p.experience === applied.exp;

      return okCity && okPrice && okType && okExp;

    });

  }, [applied]);

  return (

    <>

      <SearchBanner

        city={city}
        setCity={setCity}

        price={price}
        setPrice={setPrice}

        type={type}
        setType={setType}

        exp={exp}
        setExp={setExp}

        onApply={() =>
          setApplied({
            city,
            price,
            type,
            exp,
          })
        }

      />

      <section className="result-section">

        <div className="container">

          <div className="result-header">

            <div>

              <span style={{color: "#ffffff" }}>

                SEARCH RESULT

              </span>

              <h2 className="section-title" style={{color: "#6054d1" }}>

                Tìm thấy
                {" "}
                {results.length}
                {" "}
                photographer

              </h2>

              <p className="section-desc" style={{color: "#ffffff" }}>

                Danh sách được lọc theo
                tiêu chí bạn đã chọn.

              </p>

            </div>

          </div>

          <div className="result-grid">

            {results.length === 0 && (

              <div className="empty-result">

                <h3>

                  Không tìm thấy photographer phù hợp

                </h3>

                <p>

                  Hãy thử thay đổi bộ lọc.

                </p>

              </div>

            )}

            {results.map((p) => (

              <div
                key={p.id}
                className="photographer-card"
              >

                <div className="photographer-image">

                  <img
                    src={
                      p.avatar ||
                      `https://picsum.photos/700/500?random=${p.id}`
                    }
                    alt={p.fullName}
                  />

                  <div className="photo-rating">

                    ⭐ {avgRating(p.reviews)}

                  </div>

                </div>

                <div className="popular-content">

                  <h3 >

                    {p.fullName}

                  </h3>

                  <div className="popular-location">

                    📍 {p.city}

                    {" • "}

                    {p.distanceKm} km

                  </div>

                  <div className="photo-tags">

                    <span className="popular-price">

                      {p.priceRange}

                    </span>

                    <span className="popular-price">

                      {p.experience}

                    </span>

                  </div>

                  <p className="popular-location">

                    {p.photoTypes.join(" • ")}

                  </p>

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

        </div>

      </section>

    </>

  );

}