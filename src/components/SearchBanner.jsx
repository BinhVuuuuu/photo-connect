import {
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaCamera,
  FaUserClock,
  FaFilter,
  FaCheckCircle,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";

import {
  CITIES,
  PRICE_RANGES,
  PHOTO_TYPES,
  EXPERIENCE_LEVELS,
} from "../data/photographers";

export default function SearchBanner({
  city,
  setCity,
  price,
  setPrice,
  type,
  setType,
  exp,
  setExp,
  onApply,
}) {
  return (
    <section className="search-banner">

      <div className="search-banner-bg"></div>

      <div className="search-content">

        <div className="search-title">

          <span className="section-badge">
            PHOTO CONNECT
          </span>

          <h1>
            Tìm photographer phù hợp
          </h1>

          <p>
            Lọc nhanh để tìm nhiếp ảnh gia phù hợp
            với nhu cầu của bạn.
          </p>

        </div>

        {/* FILTER */}

        <div className="search-grid">

          {/* CITY */}

          <div className="search-item">

            <label>

              <FaMapMarkerAlt />

              Thành phố

            </label>

            <select
              value={city}
              onChange={(e)=>setCity(e.target.value)}
            >

              {["Tất cả",...CITIES].map(item=>(

                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>

              ))}

            </select>

          </div>

          {/* PRICE */}

          <div className="search-item">

            <label>

              <FaMoneyBillWave />

              Mức giá

            </label>

            <select
              value={price}
              onChange={(e)=>setPrice(e.target.value)}
            >

              {["Tất cả",...PRICE_RANGES].map(item=>(

                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>

              ))}

            </select>

          </div>

          {/* TYPE */}

          <div className="search-item">

            <label>

              <FaCamera />

              Thể loại

            </label>

            <select
              value={type}
              onChange={(e)=>setType(e.target.value)}
            >

              {["Tất cả",...PHOTO_TYPES].map(item=>(

                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>

              ))}

            </select>

          </div>

          {/* EXP */}

          <div className="search-item">

            <label>

              <FaUserClock />

              Kinh nghiệm

            </label>

            <select
              value={exp}
              onChange={(e)=>setExp(e.target.value)}
            >

              {["Tất cả",...EXPERIENCE_LEVELS].map(item=>(

                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>

              ))}

            </select>

          </div>

        </div>

        {/* BUTTON */}

        <button
          className="apply-filter"
          onClick={onApply}
        >

          <FaFilter />

          Áp dụng bộ lọc

        </button>

        {/* INFO */}

        <div className="search-info">

          <div className="info-box">

            <FaCheckCircle />

            <div>

              <strong>

                Nhiều lựa chọn

              </strong>

              <span>

                Hàng trăm nhiếp ảnh gia

              </span>

            </div>

          </div>

          <div className="info-box">

            <FaShieldAlt />

            <div>

              <strong>

                Đáng tin cậy

              </strong>

              <span>

                Được xác minh chất lượng

              </span>

            </div>

          </div>

          <div className="info-box">

            <FaStar />

            <div>

              <strong>

                Đánh giá thực

              </strong>

              <span>

                Từ khách hàng thật

              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );

}