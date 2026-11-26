import React from "react";
import { INITIAL_BRANCHES } from "../../data/mockData";

export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;
  const branch = INITIAL_BRANCHES.find((b) => b.id === receipt.branchId);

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
          padding: "24px",
          borderRadius: "12px",
          width: "320px",
          fontSize: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "12px" }}>
          <div style={{ fontWeight: "bold", fontSize: "15px" }}>
            HỆ THỐNG TRÀ SỮA & CÀ PHÊ
          </div>
          <div>{branch?.name}</div>
          <div style={{ color: "#64748b" }}>{branch?.address}</div>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px dashed #cbd5e1",
            margin: "8px 0",
          }}
        />
        <div>
          Mã HĐ: <strong>{receipt.id}</strong>
        </div>
        <div>
          Thời gian: <strong>{receipt.createdAt}</strong>
        </div>
        <div>
          Thu ngân: <strong>{receipt.cashier}</strong>
        </div>
        <div>
          Khách hàng: <strong>{receipt.customerName}</strong>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px dashed #cbd5e1",
            margin: "8px 0",
          }}
        />
        <div>
          {receipt.items.map((it, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                margin: "4px 0",
              }}
            >
              <span>
                {it.quantity}x {it.product.name}
              </span>
              <span>
                {(it.product.price * it.quantity).toLocaleString("vi-VN")} đ
              </span>
            </div>
          ))}
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px dashed #cbd5e1",
            margin: "8px 0",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "13px",
            fontWeight: "bold",
          }}
        >
          <span>Tổng thanh toán:</span>
          <span>{receipt.totalAmount.toLocaleString("vi-VN")} đ</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Hình thức:</span>
          <span>{receipt.paymentMethod}</span>
        </div>

        <div style={{ textAlign: "center", marginTop: "16px" }}>
          <button
            onClick={onClose}
            style={{
              padding: "6px 16px",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
              background: "#f8fafc",
              cursor: "pointer",
            }}
          >
            Đóng Hóa Đơn
          </button>
        </div>
      </div>
    </div>
  );
}
