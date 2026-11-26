import React from "react";
import { useStore } from "../../context/StoreContext";
import { INITIAL_BRANCHES } from "../../data/mockData";

export default function HistoryView({ onSelectReceipt }) {
  const { state } = useStore();

  return (
    <div
      style={{
        background: "#fff",
        padding: "24px",
        borderRadius: "12px",
        border: "1px solid #e2e8f0",
      }}
    >
      <h2 style={{ margin: "0 0 16px 0", fontSize: "18px" }}>
        Lịch Sử Đơn Hàng & Kiểm Soát Giao Dịch
      </h2>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          fontSize: "13px",
        }}
      >
        <thead>
          <tr
            style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}
          >
            <th style={{ padding: "10px" }}>Mã HĐ</th>
            <th style={{ padding: "10px" }}>Thời Gian</th>
            <th style={{ padding: "10px" }}>Chi Nhánh</th>
            <th style={{ padding: "10px" }}>Sản Phẩm</th>
            <th style={{ padding: "10px" }}>Khách Hàng</th>
            <th style={{ padding: "10px" }}>Thu Ngân</th>
            <th style={{ padding: "10px" }}>Phương Thức</th>
            <th style={{ padding: "10px" }}>Tổng Tiền</th>
            <th style={{ padding: "10px" }}>Thao Tác</th>
          </tr>
        </thead>
        <tbody>
          {state.orders.map((ord) => (
            <tr key={ord.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
              <td
                style={{
                  padding: "10px",
                  fontWeight: "bold",
                  color: "#2563eb",
                }}
              >
                {ord.id}
              </td>
              <td style={{ padding: "10px", color: "#475569" }}>
                {ord.createdAt}
              </td>
              <td style={{ padding: "10px" }}>
                {INITIAL_BRANCHES.find((b) => b.id === ord.branchId)?.name}
              </td>
              <td style={{ padding: "10px" }}>
                {ord.items?.length ? (
                  ord.items.map((item, index) => (
                    <div key={`${item.product.id}-${index}`}>
                      {item.product.name} × {item.quantity}
                    </div>
                  ))
                ) : (
                  <span style={{ color: "#64748b" }}>Không có sản phẩm</span>
                )}
              </td>
              <td style={{ padding: "10px" }}>{ord.customerName}</td>
              <td style={{ padding: "10px" }}>{ord.cashier}</td>
              <td style={{ padding: "10px" }}>
                <span
                  style={{
                    background: "#f1f5f9",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    fontWeight: "bold",
                  }}
                >
                  {ord.paymentMethod}
                </span>
              </td>
              <td
                style={{
                  padding: "10px",
                  fontWeight: "bold",
                  color: "#dc2626",
                }}
              >
                {ord.totalAmount.toLocaleString("vi-VN")} đ
              </td>
              <td style={{ padding: "10px" }}>
                <button
                  onClick={() => onSelectReceipt(ord)}
                  style={{
                    background: "#eff6ff",
                    color: "#2563eb",
                    border: "1px solid #bfdbfe",
                    borderRadius: "4px",
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                >
                  Xem Bill
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
