import React from "react";

export default function ProductCard({ product, onSelect }) {
  return (
    <div
      onClick={() => onSelect(product)}
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        overflow: "hidden",
        border: "1px solid #e7dfd5",
        textAlign: "center",
        cursor: "pointer",
        boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
        transition: "transform 0.15s, box-shadow 0.15s",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-3px)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {/* ẢNH THỰC TẾ CỦA SẢN PHẨM */}
      <div
        style={{
          width: "100%",
          height: "140px",
          overflow: "hidden",
          background: "#f5efe6",
        }}
      >
        <img
          src={
            product.image ||
            "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&auto=format&fit=crop&q=80"
          }
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.3s",
          }}
        />
      </div>

      <div
        style={{
          padding: "14px 12px 12px 12px",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontWeight: "bold",
            fontSize: "14px",
            color: "#2b1810",
            minHeight: "38px",
            lineHeight: 1.3,
          }}
        >
          {product.name}
        </div>
        <div
          style={{
            color: "#b45309",
            fontWeight: "bold",
            fontSize: "15px",
            marginTop: "6px",
          }}
        >
          {product.price.toLocaleString("vi-VN")} đ
        </div>
        <button
          style={{
            marginTop: "10px",
            width: "100%",
            padding: "7px",
            borderRadius: "6px",
            border: "1px solid #d6c7b2",
            background: "#fcfaf7",
            color: "#854d0e",
            fontWeight: 600,
            cursor: "pointer",
            fontSize: "12px",
          }}
        >
          + Thêm Món
        </button>
      </div>
    </div>
  );
}
