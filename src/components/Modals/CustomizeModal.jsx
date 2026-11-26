import React, { useState } from "react";
import { useStore } from "../../context/StoreContext";

export default function CustomizeModal({ product, onClose }) {
  const { dispatch } = useStore();
  const [sugar, setSugar] = useState(100);
  const [ice, setIce] = useState(100);

  const handleConfirm = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { product, quantity: 1, sugar, ice, toppings: [] },
    });
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "24px",
          width: "360px",
          maxWidth: "90%",
        }}
      >
        <h3 style={{ margin: "0 0 14px 0", fontSize: "16px" }}>
          Tùy Chọn: {product.name}
        </h3>

        <div style={{ marginBottom: "14px" }}>
          <label style={{ fontSize: "13px", fontWeight: "bold" }}>
            Lượng Đường:
          </label>
          <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
            {[0, 30, 50, 70, 100].map((v) => (
              <button
                key={v}
                onClick={() => setSugar(v)}
                style={{
                  flex: 1,
                  padding: "6px 0",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  background: sugar === v ? "#2563eb" : "#fff",
                  color: sugar === v ? "#fff" : "#0f172a",
                  cursor: "pointer",
                }}
              >
                {v}%
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label style={{ fontSize: "13px", fontWeight: "bold" }}>
            Lượng Đá:
          </label>
          <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
            {[0, 50, 100].map((v) => (
              <button
                key={v}
                onClick={() => setIce(v)}
                style={{
                  flex: 1,
                  padding: "6px 0",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  background: ice === v ? "#2563eb" : "#fff",
                  color: ice === v ? "#fff" : "#0f172a",
                  cursor: "pointer",
                }}
              >
                {v}%
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "8px",
            marginTop: "20px",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "8px 14px",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Hủy
          </button>
          <button
            onClick={handleConfirm}
            style={{
              padding: "8px 14px",
              borderRadius: "6px",
              border: "none",
              background: "#2563eb",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Xác Nhận
          </button>
        </div>
      </div>
    </div>
  );
}
