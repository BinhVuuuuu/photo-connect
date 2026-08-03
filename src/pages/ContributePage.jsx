import { useState } from "react";
import toast from "react-hot-toast";

import {
  CITIES,
  EXPERIENCE_LEVELS,
  PHOTO_TYPES,
  PRICE_RANGES,
} from "../data/photographers";

export default function ContributePage() {
  const [rating, setRating] = useState(4);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    toast.success(
      "🎉 Cảm ơn bạn! Đóng góp đã được ghi nhận."
    );

    e.target.reset();

    setRating(4);
  };

  const ratingLabel = (value) => {
    if (value < 2) return "Cần cải thiện";
    if (value < 3) return "Tạm ổn";
    if (value < 4) return "Khá";
    if (value < 4.5) return "Tốt";
    return "Xuất sắc";
  };

  return (

    <section className="contribute-page">

      <div className="contribute-form">

        <div className="section-header">

          <span className="section-badge">

            PHOTO CONNECT

          </span>

          <h2 className="contribute-title"> 

            Đóng góp thông tin

          </h2>

          <p>

            Chia sẻ photographer bạn biết
            để giúp cộng đồng dễ dàng tìm kiếm.

          </p>

        </div>

        {submitted && (

          <div className="success-box">

            ✅ Đã ghi nhận đóng góp của bạn.

          </div>

        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          <div className="form-grid">

            <Input

              label="Tên photographer / Studio"

              placeholder="Ví dụ: Nam Studio"

            />

            <Select

              label="Thể loại"

              options={PHOTO_TYPES}

            />

          </div>

          <div className="form-grid">

            <Input

              label="Địa chỉ"

              placeholder="123 Chùa Láng"

            />

            <Select

              label="Kinh nghiệm"

              options={EXPERIENCE_LEVELS}

            />

          </div>

          <div className="form-grid">

            <Select

              label="Mức giá"

              options={PRICE_RANGES}

            />

            <Select

              label="Thành phố"

              options={CITIES}

            />

          </div>

          <div className="rating-wrap">

            <div className="rating-head">

              <label>

                Đánh giá của bạn

              </label>

              <span className="rating-badge">

                {ratingLabel(rating)}

              </span>

            </div>

            <div className="rating-row">

              <InteractiveStarRating

                rating={rating}

                setRating={setRating}

              />

              <span className="rating-score">

                {rating.toFixed(1)}

              </span>

            </div>

          </div>

          <div>

            <label className="contribute-label">

              Đánh giá ngắn

            </label>

            <textarea

              className="theme-field"

              rows={6}

              placeholder="Chia sẻ trải nghiệm của bạn..."

              required

            />

          </div>

          <button

            type="submit"

            className="submit-btn"

          >

            Gửi đánh giá

          </button>

        </form>

      </div>

    </section>

  );

}

function InteractiveStarRating({ rating, setRating }) {

  const handleClick = (e, starIndex) => {

    const rect = e.currentTarget.getBoundingClientRect();

    const isLeftHalf =
      e.clientX - rect.left < rect.width / 2;

    const value =
      isLeftHalf
        ? starIndex - 0.5
        : starIndex;

    setRating(value);

  };

  const stars = [1, 2, 3, 4, 5].map((i) => {

    if (rating >= i) return 1;

    if (rating >= i - 0.5) return 0.5;

    return 0;

  });

  return (

    <div className="star-rating">

      {stars.map((fill, index) => (

        <button

          key={index}

          type="button"

          className="star-btn"

          onClick={(e) =>
            handleClick(e, index + 1)
          }

        >

          <Star
            fill={fill}
            index={index}
          />

        </button>

      ))}

    </div>

  );

}

function Star({ fill, index }) {

  const id = `star-${index}-${fill}`;

  const offset = `${fill * 100}%`;

  return (

    <svg
      width="38"
      height="38"
      viewBox="0 0 24 24"
    >

      <defs>

        <linearGradient id={id}>

          <stop
            offset={offset}
            stopColor="#FACC15"
          />

          <stop
            offset={offset}
            stopColor="#CBD5E1"
          />

        </linearGradient>

      </defs>

      <path

        fill={`url(#${id})`}

        d="M12 2l2.83 5.74 6.33.92-4.58 4.46 1.08 6.3L12 16.97 6.34 19.42l1.08-6.3L2.84 8.66l6.33-.92L12 2z"

      />

    </svg>

  );

}

function Input({

  label,

  placeholder,

}) {

  return (

    <div className="form-group">

      <label>

        {label}

      </label>

      <input

        required

        placeholder={placeholder}

        className="theme-field"

      />

    </div>

  );

}

function Select({

  label,

  options,

}) {

  return (

    <div className="form-group">

      <label>

        {label}

      </label>

      <select

        required

        className="theme-field"

      >

        <option value="">

          Chọn...

        </option>

        {options.map((item) => (

          <option

            key={item}

            value={item}

          >

            {item}

          </option>

        ))}

      </select>

    </div>

  );

}