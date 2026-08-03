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
    toast.success("Gửi đánh giá thành công! Cảm ơn bạn đã đóng góp 💜");
    e.currentTarget.reset();
    setRating(4);
  };

  const ratingLabel = (r) => {
    if (r < 2) return "Cần cải thiện";
    if (r < 3) return "Tạm ổn";
    if (r < 4) return "Khá";
    if (r < 4.5) return "Tốt";
    return "Xuất sắc";
  };

  return (
    <div className="space-y-5">
      <h2 className="section-title">Đánh giá</h2>
      <p className="text-xl">Đóng góp thông tin thợ chụp ảnh tại đây!</p>

      {submitted && (
        <div className="card-dark p-4 text-green-300">
          ✅ Đã ghi nhận đóng góp (demo local, chưa lưu database).
        </div>
      )}

      <form onSubmit={handleSubmit} className="card-dark p-6 md:p-8 space-y-5">
        <h3 className="text-4xl font-bold text-[#8b5cf6]">
          Thông tin thợ chụp ảnh
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <Input label="Tên thợ / studio *" placeholder="VD: Nam Studio" />
          <Select label="Thể loại chụp *" options={PHOTO_TYPES} />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Input label="Địa chỉ *" placeholder="VD: 123 Chùa Láng, Đống Đa" />
          <Select label="Số năm kinh nghiệm *" options={EXPERIENCE_LEVELS} />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Select label="Giá trung bình *" options={PRICE_RANGES} />
          <Select label="Thành phố/tỉnh *" options={CITIES} />
        </div>

        {/* Rating bằng sao */}
        <div className="rating-wrap">
          <div className="rating-head">
            <label className="theme-label !mb-0">Đánh giá của bạn</label>
            <span className="rating-badge">{ratingLabel(rating)}</span>
          </div>

          <div className="flex items-center justify-between">
            <InteractiveStarRating rating={rating} setRating={setRating} />
            <div className="rating-score">{rating.toFixed(1)}</div>
          </div>
        </div>

        <div>
          <label className="theme-label">Đánh giá ngắn *</label>
          <textarea
            className="theme-field"
            rows={5}
            placeholder="Chia sẻ trải nghiệm của bạn về thợ chụp ảnh này..."
            required
          />
        </div>

        <button type="submit" className="w-full menu-btn">
          Gửi đánh giá
        </button>
      </form>
    </div>
  );
}

function InteractiveStarRating({ rating, setRating }) {
  // click trái sao = .5, click phải sao = .0 (ví dụ sao 4: trái=3.5, phải=4)
  const handleClick = (e, starIndex) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const isLeftHalf = e.clientX - rect.left < rect.width / 2;
    const value = isLeftHalf ? starIndex - 0.5 : starIndex;
    setRating(value);
  };

  const stars = [1, 2, 3, 4, 5].map((i) => {
    if (rating >= i) return 1;
    if (rating >= i - 0.5) return 0.5;
    return 0;
  });

  return (
    <div className="flex items-center gap-2" aria-label={`Rating ${rating}`}>
      {stars.map((fill, idx) => (
        <button
          key={idx}
          type="button"
          onClick={(e) => handleClick(e, idx + 1)}
          className="p-0 bg-transparent border-0 cursor-pointer"
          title={`Đánh giá ${idx + 1} sao`}
        >
          <Star fill={fill} index={idx} />
        </button>
      ))}
    </div>
  );
}

function Star({ fill, index }) {
  // fill: 0 | 0.5 | 1
  const id = `star-grad-${index}-${fill}`;
  const offset = `${fill * 100}%`;

  return (
    <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop offset={offset} stopColor="#facc15" />
          <stop offset={offset} stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M12 2l2.83 5.74 6.33.92-4.58 4.46 1.08 6.3L12 16.97 6.34 19.42l1.08-6.3L2.84 8.66l6.33-.92L12 2z"
      />
    </svg>
  );
}

function Input({ label, placeholder }) {
  return (
    <div>
      <label className="theme-label">{label}</label>
      <input required placeholder={placeholder} className="theme-field" />
    </div>
  );
}

function Select({ label, options }) {
  return (
    <div>
      <label className="theme-label">{label}</label>
      <select required className="theme-field">
        <option value="">Choose options</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}