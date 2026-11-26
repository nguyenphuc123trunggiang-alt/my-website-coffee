import React from "react";
import { useStore } from "../../context/StoreContext";
import { MEMBERS } from "../../data/mockData";

export default function CartPanel({ onOpenCheckout }) {
  const { state, dispatch } = useStore();

  const total = state.cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        border: "1px solid #e2e8f0",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h3
        style={{
          margin: "0 0 14px 0",
          fontSize: "16px",
          borderBottom: "1px solid #f1f5f9",
          paddingBottom: "10px",
        }}
      >
        Đơn Hàng Hiện Tại
      </h3>

      <div
        style={{
          background: "#f8fafc",
          padding: "10px",
          borderRadius: "8px",
          marginBottom: "14px",
          fontSize: "13px",
          border: "1px solid #e2e8f0",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "6px",
          }}
        >
          <span style={{ color: "#64748b" }}>Khách hàng:</span>
          <strong>
            {state.customer.name} ({state.customer.rank})
          </strong>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          {MEMBERS.map((m) => (
            <button
              key={m.id}
              onClick={() => dispatch({ type: "SET_CUSTOMER", payload: m })}
              style={{
                fontSize: "11px",
                padding: "3px 6px",
                borderRadius: "4px",
                border: "1px solid #cbd5e1",
                background:
                  state.customer.phone === m.phone ? "#2563eb" : "#fff",
                color: state.customer.phone === m.phone ? "#fff" : "#0f172a",
                cursor: "pointer",
              }}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{ minHeight: "220px", maxHeight: "350px", overflowY: "auto" }}
      >
        {state.cart.length === 0 ? (
          <div
            style={{ textAlign: "center", color: "#94a3b8", padding: "40px 0" }}
          >
            Chưa chọn món nào
          </div>
        ) : (
          state.cart.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: "10px 0",
                borderBottom: "1px dashed #e2e8f0",
                fontSize: "13px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 600,
                }}
              >
                <span>{item.product.name}</span>
                <span>
                  {(item.product.price * item.quantity).toLocaleString("vi-VN")}{" "}
                  đ
                </span>
              </div>
              <div
                style={{ color: "#64748b", fontSize: "11px", marginTop: "2px" }}
              >
                Đường: {item.sugar}% • Đá: {item.ice}%
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "6px",
                }}
              >
                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_QUANTITY",
                      payload: { index: idx, quantity: item.quantity - 1 },
                    })
                  }
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "4px",
                    border: "1px solid #cbd5e1",
                    background: "#fff",
                    cursor: "pointer",
                  }}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_QUANTITY",
                      payload: { index: idx, quantity: item.quantity + 1 },
                    })
                  }
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "4px",
                    border: "1px solid #cbd5e1",
                    background: "#fff",
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div
        style={{
          borderTop: "2px solid #f1f5f9",
          paddingTop: "14px",
          marginTop: "10px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          <span>Tổng tiền:</span>
          <span style={{ color: "#dc2626" }}>
            {total.toLocaleString("vi-VN")} đ
          </span>
        </div>

        <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
          <button
            disabled={state.cart.length === 0}
            onClick={() => dispatch({ type: "CLEAR_CART" })}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              background: "#fff",
              cursor: "pointer",
              color: "#64748b",
            }}
          >
            Hủy
          </button>
          <button
            disabled={state.cart.length === 0}
            onClick={onOpenCheckout}
            style={{
              flex: 2,
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              background: state.cart.length === 0 ? "#cbd5e1" : "#16a34a",
              color: "#fff",
              fontWeight: "bold",
              cursor: state.cart.length === 0 ? "not-allowed" : "pointer",
            }}
          >
            Thanh Toán
          </button>
        </div>
      </div>
    </div>
  );
}
