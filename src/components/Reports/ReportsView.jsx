import React from "react";
import { useStore } from "../../context/StoreContext";
import { INITIAL_BRANCHES } from "../../data/mockData";

export default function ReportsView() {
  const { state } = useStore();

  const totalRevenueAll = state.orders.reduce(
    (sum, o) => sum + o.totalAmount,
    0,
  );

  // Thống kê theo phương thức thanh toán
  const paymentStats = state.orders.reduce((acc, o) => {
    acc[o.paymentMethod] = (acc[o.paymentMethod] || 0) + o.totalAmount;
    return acc;
  }, {});

  // Doanh thu từng chi nhánh
  const branchData = INITIAL_BRANCHES.map((b) => {
    const branchOrders = state.orders.filter((o) => o.branchId === b.id);
    const revenue = branchOrders.reduce((sum, o) => sum + o.totalAmount, 0);
    return { ...b, revenue, count: branchOrders.length };
  });

  const maxRevenue = Math.max(...branchData.map((b) => b.revenue), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* 1. TIÊU ĐỀ & 4 THẺ THỐNG KÊ CHI NHÁNH */}
      <div>
        <div style={{ marginBottom: "16px" }}>
          <h2 style={{ margin: 0, fontSize: "18px", color: "#2b1810" }}>
            Báo Cáo Doanh Thu Chuỗi Cửa Hàng
          </h2>
          <p
            style={{ margin: "4px 0 0 0", color: "#78716c", fontSize: "13px" }}
          >
            Tổng hợp doanh thu và số lượng đơn hàng theo từng chi nhánh theo
            thời gian thực.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {branchData.map((b) => (
            <div
              key={b.id}
              style={{
                background: "#ffffff",
                padding: "20px",
                borderRadius: "12px",
                border: "1px solid #e7dfd5",
                boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "#854d0e",
                }}
              >
                {b.name}
              </div>
              <div
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#16a34a",
                  margin: "10px 0",
                }}
              >
                {b.revenue.toLocaleString("vi-VN")} đ
              </div>
              <div style={{ fontSize: "13px", color: "#57534e" }}>
                Tổng đơn bán ra: <strong>{b.count}</strong> đơn
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. LẤP ĐẦY KHOẢNG TRỐNG: BIỂU ĐỒ CỘT DOANH THU & PHÂN BỔ THANH TOÁN */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: "20px",
        }}
      >
        {/* Biểu đồ cột so sánh chi nhánh */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "12px",
            border: "1px solid #e7dfd5",
            boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
          }}
        >
          <h3
            style={{ margin: "0 0 16px 0", fontSize: "16px", color: "#2b1810" }}
          >
            📊 Biểu Đồ So Sánh Doanh Thu Giữa Các Chi Nhánh
          </h3>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              marginTop: "12px",
            }}
          >
            {branchData.map((b) => {
              const percent = Math.round((b.revenue / maxRevenue) * 100);
              return (
                <div key={b.id}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "13px",
                      marginBottom: "4px",
                    }}
                  >
                    <strong>{b.name}</strong>
                    <span style={{ color: "#16a34a", fontWeight: "bold" }}>
                      {b.revenue.toLocaleString("vi-VN")} đ ({b.count} đơn)
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: "14px",
                      background: "#f5efe6",
                      borderRadius: "8px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.max(percent, 4)}%`,
                        height: "100%",
                        background:
                          b.revenue > 0
                            ? "linear-gradient(90deg, #d97706, #16a34a)"
                            : "#e7dfd5",
                        borderRadius: "8px",
                        transition: "width 0.5s",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tỷ trọng phương thức thanh toán */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "12px",
            border: "1px solid #e7dfd5",
            boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
          }}
        >
          <h3
            style={{ margin: "0 0 16px 0", fontSize: "16px", color: "#2b1810" }}
          >
            💳 Phân Bổ Phương Thức Thanh Toán
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {[
              { id: "VIETQR", label: "📱 Chuyển Khoản VietQR" },
              { id: "CASH", label: "💵 Tiền Mặt Tại Quầy" },
              { id: "WALLET", label: "👛 Ví Điện Tử Momo/Zalo" },
              { id: "CARD", label: "💳 Quẹt Thẻ Ngân Hàng" },
            ].map((method) => {
              const amt = paymentStats[method.id] || 0;
              const pct =
                totalRevenueAll > 0
                  ? Math.round((amt / totalRevenueAll) * 100)
                  : 0;
              return (
                <div
                  key={method.id}
                  style={{
                    borderBottom: "1px dashed #f1f5f9",
                    paddingBottom: "8px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "13px",
                    }}
                  >
                    <span>{method.label}</span>
                    <strong style={{ color: "#854d0e" }}>
                      {amt.toLocaleString("vi-VN")} đ ({pct}%)
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: "20px",
              padding: "12px",
              background: "#fdfbf7",
              borderRadius: "8px",
              border: "1px solid #e7dfd5",
              fontSize: "13px",
            }}
          >
            💰 <strong>Tổng doanh thu toàn chuỗi:</strong>{" "}
            <span style={{ color: "#16a34a", fontWeight: "bold" }}>
              {totalRevenueAll.toLocaleString("vi-VN")} đ
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
