import React, { useState, useEffect } from "react";
import { INITIAL_BRANCHES } from "../../data/mockData";

export default function HomeView({ onGoToPOS }) {
  const slides = [
    {
      title: "Hương Vị Cà Phê & Trà Sữa Đậm Đà",
      subtitle:
        "Quét mã VietQR hoặc tải app để nhận ngay voucher giảm 20% cho đơn đầu tiên.",
      tag: "NGUYÊN BẢN TỪNG GIỌT",
      bgGradient:
        "linear-gradient(135deg, #2b1810 0%, #452417 60%, #78350f 100%)",
      type: "qr",
    },
    {
      title: "Bộ Sưu Tập Trà Trái Cây Tươi Mát",
      subtitle:
        "Thanh lọc cơ thể, ngọt thanh mọng nước kết hợp cùng các dòng trà ủ hoa quả tươi.",
      tag: "BEST SELLER MÙA HÈ",
      bgGradient:
        "linear-gradient(135deg, #1c1917 0%, #3e2419 60%, #b45309 100%)",
      type: "image",
      imageUrl:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80",
    },
    {
      title: "Không Gian Thư Giãn & Làm Việc Lý Tưởng",
      subtitle:
        "Hệ thống bàn ghế tiêu chuẩn, điều hòa mát lạnh và wifi tốc độ cao toàn chuỗi.",
      tag: "TIỆN ÍCH CHUỖI",
      bgGradient:
        "linear-gradient(135deg, #1f2937 0%, #332219 60%, #92400e 100%)",
      type: "image",
      imageUrl:
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "28px",
        width: "100%",
      }}
    >
      {/* 1. HERO SLIDER */}
      <div
        style={{
          background: slides[currentSlide].bgGradient,
          borderRadius: "16px",
          padding: "40px 48px",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(43, 24, 16, 0.25)",
          minHeight: "260px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "all 0.5s ease-in-out",
        }}
      >
        <button
          onClick={prevSlide}
          style={{
            position: "absolute",
            left: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(0,0,0,0.4)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "38px",
            height: "38px",
            cursor: "pointer",
            fontSize: "18px",
            zIndex: 10,
          }}
        >
          ❮
        </button>

        <div style={{ maxWidth: "580px", zIndex: 2, paddingLeft: "20px" }}>
          <span
            style={{
              background: "#fef3c7",
              color: "#854d0e",
              fontSize: "11px",
              fontWeight: "bold",
              padding: "4px 10px",
              borderRadius: "20px",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            {slides[currentSlide].tag}
          </span>
          <h1
            style={{
              fontSize: "30px",
              margin: "14px 0 8px 0",
              fontWeight: "bold",
              color: "#fef3c7",
              lineHeight: 1.3,
            }}
          >
            {slides[currentSlide].title}
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "#e7dfd5",
              margin: "0 0 22px 0",
              lineHeight: 1.6,
            }}
          >
            {slides[currentSlide].subtitle}
          </p>
          <button
            onClick={onGoToPOS}
            style={{
              background: "#d97706",
              color: "#fff",
              border: "none",
              padding: "12px 24px",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "14px",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(217, 119, 6, 0.4)",
            }}
          >
            🛒 Mở Bán Tại Quầy POS Ngay
          </button>
        </div>

        <div style={{ zIndex: 2, paddingRight: "20px" }}>
          {slides[currentSlide].type === "qr" ? (
            <div
              style={{
                background: "#fff",
                padding: "12px",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              }}
            >
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=https://chaincoffee.vn/menu"
                alt="QR Menu"
                style={{
                  width: "130px",
                  height: "130px",
                  display: "block",
                  borderRadius: "6px",
                }}
              />
              <div
                style={{
                  color: "#2b1810",
                  fontSize: "11px",
                  fontWeight: "bold",
                  marginTop: "6px",
                }}
              >
                Quét Mã Đặt Món
              </div>
            </div>
          ) : (
            <img
              src={slides[currentSlide].imageUrl}
              alt="Drink Banner"
              style={{
                width: "280px",
                height: "180px",
                objectFit: "cover",
                borderRadius: "14px",
                border: "3px solid rgba(255,255,255,0.2)",
                boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
              }}
            />
          )}
        </div>

        <button
          onClick={nextSlide}
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(0,0,0,0.4)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "38px",
            height: "38px",
            cursor: "pointer",
            fontSize: "18px",
            zIndex: 10,
          }}
        >
          ❯
        </button>

        <div
          style={{
            position: "absolute",
            bottom: "14px",
            left: "68px",
            display: "flex",
            gap: "8px",
            zIndex: 3,
          }}
        >
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              style={{
                width: idx === currentSlide ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                border: "none",
                background:
                  idx === currentSlide ? "#fbbf24" : "rgba(255,255,255,0.4)",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>
      </div>

      {/* 2. DỊCH VỤ CƠ BẢN (LINK ẢNH ĐÃ SỬA CHUẨN, CÓ FALLBACK) */}
      <div>
        <h3
          style={{
            fontSize: "18px",
            margin: "0 0 16px 0",
            color: "#2b1810",
            fontWeight: "bold",
          }}
        >
          Dịch Vụ & Tiện Ích Chuỗi Cửa Hàng
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px",
          }}
        >
          {[
            {
              img: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400&auto=format&fit=crop&q=80",
              title: "Giao Hàng Tốc Hành",
              desc: "Đóng gói túi cách nhiệt giữ đá chuẩn vị, giao nhanh tận tay dưới 30 phút.",
            },
            {
              // ẢNH MÁY POS / QUẸT THẺ THANH TOÁN
              img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&auto=format&fit=crop&q=80",
              title: "Thanh Toán Đa Phương Thức",
              desc: "Tích hợp quét VietQR động, Momo, thẻ ngân hàng POS và tiền mặt.",
            },
            {
              img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&auto=format&fit=crop&q=80",
              title: "Tích Điểm Thành Viên",
              desc: "Nâng hạng VIP tự động, tích lũy điểm thưởng đổi voucher trên từng đơn.",
            },
            {
              img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&auto=format&fit=crop&q=80",
              title: "Cung Cấp Hội Nghị & Sự Kiện",
              desc: "Nhận đặt đồ uống và set bánh số lượng lớn cho công ty và sự kiện.",
            },
          ].map((srv, idx) => (
            <div
              key={idx}
              style={{
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid #e7dfd5",
                boxShadow: "0 2px 4px rgba(0,0,0,0.03)",
              }}
            >
              <img
                src={srv.img}
                alt={srv.title}
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=400&auto=format&fit=crop&q=80";
                }}
                style={{
                  width: "100%",
                  height: "130px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div style={{ padding: "16px" }}>
                <h4
                  style={{
                    margin: "0 0 6px 0",
                    fontSize: "15px",
                    color: "#2b1810",
                  }}
                >
                  {srv.title}
                </h4>
                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    color: "#78716c",
                    lineHeight: 1.5,
                  }}
                >
                  {srv.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. MẠNG XÃ HỘI */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: "16px",
          padding: "28px 32px",
          border: "1px solid #e7dfd5",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "28px",
        }}
      >
        <div>
          <h4
            style={{ margin: "0 0 12px 0", fontSize: "16px", color: "#2b1810" }}
          >
            🌐 Kênh Mạng Xã Hội Chính Thức
          </h4>
          <p
            style={{ fontSize: "13px", color: "#78716c", margin: "0 0 16px 0" }}
          >
            Theo dõi để cập nhật các chương trình ưu đãi và khuyến mãi:
          </p>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <a
              href="https://zalo.me"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 14px",
                borderRadius: "8px",
                background: "#f0f9ff",
                color: "#0284c7",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "13px",
                border: "1px solid #bae6fd",
              }}
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg"
                alt="Zalo"
                style={{ width: "22px", height: "22px" }}
              />
              Zalo Official Account: @ChainCoffeeTea
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 14px",
                borderRadius: "8px",
                background: "#fdf2f8",
                color: "#db2777",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "13px",
                border: "1px solid #fbcfe8",
              }}
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
                alt="Instagram"
                style={{ width: "22px", height: "22px" }}
              />
              Instagram: @chain.coffee.tea
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 14px",
                borderRadius: "8px",
                background: "#eff6ff",
                color: "#2563eb",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "13px",
                border: "1px solid #bfdbfe",
              }}
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
                alt="Facebook"
                style={{ width: "22px", height: "22px" }}
              />
              Facebook: Hệ Thống Cà Phê & Trà Sữa Việt
            </a>
          </div>
        </div>

        <div>
          <h4
            style={{ margin: "0 0 12px 0", fontSize: "16px", color: "#2b1810" }}
          >
            📍 Mạng Lưới Chi Nhánh Phục Vụ
          </h4>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              fontSize: "13px",
              color: "#57534e",
            }}
          >
            {INITIAL_BRANCHES.map((b) => (
              <div
                key={b.id}
                style={{
                  borderBottom: "1px dashed #e7dfd5",
                  paddingBottom: "6px",
                }}
              >
                <strong style={{ color: "#2b1810" }}>{b.name}:</strong>{" "}
                {b.address}
                <div
                  style={{
                    color: "#854d0e",
                    fontSize: "12px",
                    marginTop: "2px",
                  }}
                >
                  Hotline: {b.phone}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
