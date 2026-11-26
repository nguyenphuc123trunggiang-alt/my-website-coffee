import React, { useState } from "react";
import { useStore } from "../../context/StoreContext";
import { STAFF_LIST } from "../../data/mockData";
import paymentQr from "../../assets/payment-qr.png";

export default function PaymentModal({ onClose, onSuccess }) {
  const { state, dispatch } = useStore();
  const [paymentMethod, setPaymentMethod] = useState("VIETQR"); // Mặc định mở VietQR
  const [cashGiven, setCashGiven] = useState("");

  const total = state.cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const staff = STAFF_LIST.find((s) => s.branchId === state.currentBranchId);
  const cashierName = staff
    ? `${staff.name} (${staff.role})`
    : "Quản Lý Trực Ca";

  const accountNumber = "0859570272";
  const accountName = "LE NGUYEN CHI TRUNG";

  const handleCheckout = () => {
    const paid = paymentMethod === "CASH" ? Number(cashGiven || total) : total;
    const change = Math.max(0, paid - total);

    dispatch({
      type: "COMPLETE_ORDER",
      payload: {
        paymentMethod,
        paidAmount: paid,
        changeAmount: change,
        cashierName,
      },
    });

    onSuccess();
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
          borderRadius: "16px",
          padding: "24px",
          width: "460px",
          maxWidth: "92%",
          boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h3
          style={{
            margin: "0 0 16px 0",
            fontSize: "18px",
            color: "#2b1810",
            fontWeight: "bold",
          }}
        >
          Phương Thức Thanh Toán
        </h3>

        {/* 4 Nút chọn phương thức thanh toán */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "8px",
            marginBottom: "16px",
          }}
        >
          {[
            { id: "CASH", label: "💵 Tiền Mặt" },
            { id: "VIETQR", label: "📱 VietQR" },
            { id: "WALLET", label: "👛 Ví Momo" },
            { id: "CARD", label: "💳 Quẹt Thẻ" },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setPaymentMethod(m.id)}
              style={{
                padding: "10px 4px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                background: paymentMethod === m.id ? "#2563eb" : "#f8fafc",
                color: paymentMethod === m.id ? "#fff" : "#0f172a",
                fontSize: "12px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Khung chi tiết theo từng phương thức */}
        <div
          style={{
            background: "#fdfbf7",
            padding: "16px",
            borderRadius: "12px",
            border: "1px solid #e7dfd5",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <span style={{ fontSize: "14px", color: "#57534e" }}>
              Tổng thanh toán:
            </span>
            <span
              style={{ fontSize: "20px", fontWeight: "bold", color: "#dc2626" }}
            >
              {total.toLocaleString("vi-VN")} đ
            </span>
          </div>

          {/* 1. QR nhận tiền */}
          {paymentMethod === "VIETQR" && (
            <div
              style={{
                textAlign: "center",
                padding: "10px 0",
                background: "#fff",
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
              }}
            >
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "13px",
                  color: "#1e3a8a",
                  marginBottom: "8px",
                }}
              >
                Quét mã bằng ứng dụng ngân hàng và nhập đúng số tiền đơn hàng
              </div>

              <div style={{ display: "flex", justifyContent: "center" }}>
                <img
                  src={paymentQr}
                  alt="Mã QR nhận tiền MB Bank của LE NGUYEN CHI TRUNG"
                  style={{
                    width: "220px",
                    height: "220px",
                    objectFit: "contain",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    padding: "4px",
                    background: "#fff",
                  }}
                />
              </div>

              <div
                style={{
                  fontSize: "12px",
                  color: "#64748b",
                  marginTop: "10px",
                  lineHeight: 1.5,
                }}
              >
                Ngân hàng: <strong>MB Bank</strong> • STK:{" "}
                <strong>{accountNumber}</strong>
                <br />
                Chủ TK: <strong>{accountName}</strong>
              </div>
            </div>
          )}

          {/* 2. TIỀN MẶT */}
          {paymentMethod === "CASH" && (
            <div>
              <label style={{ fontSize: "12px", color: "#64748b" }}>
                Tiền khách đưa:
              </label>
              <input
                type="number"
                value={cashGiven}
                onChange={(e) => setCashGiven(e.target.value)}
                placeholder="Nhập số tiền khách đưa..."
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  marginTop: "4px",
                  boxSizing: "border-box",
                  fontSize: "14px",
                }}
              />
              <div style={{ display: "flex", gap: "6px", marginTop: "8px" }}>
                {[50000, 100000, 200000, 500000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setCashGiven(amt.toString())}
                    style={{
                      flex: 1,
                      fontSize: "11px",
                      padding: "6px 2px",
                      borderRadius: "4px",
                      border: "1px solid #cbd5e1",
                      background: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    {amt / 1000}k
                  </button>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "14px",
                  fontSize: "14px",
                  borderTop: "1px dashed #e2e8f0",
                  paddingTop: "10px",
                }}
              >
                <span>Tiền thối trả khách:</span>
                <strong style={{ color: "#16a34a", fontSize: "16px" }}>
                  {Math.max(0, (Number(cashGiven) || 0) - total).toLocaleString(
                    "vi-VN",
                  )}{" "}
                  đ
                </strong>
              </div>
            </div>
          )}

          {/* 3. VÍ MOMO */}
          {paymentMethod === "WALLET" && (
            <div
              style={{
                textAlign: "center",
                padding: "14px 0",
                background: "#fff",
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
              }}
            >
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "13px",
                  color: "#a21caf",
                  marginBottom: "8px",
                }}
              >
                Quét mã ví MoMo thanh toán
              </div>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=2|99|0912345678|CHUOI_FNB|${total}`}
                alt="MoMo QR"
                style={{
                  width: "160px",
                  height: "160px",
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                }}
              />
              <div
                style={{ fontSize: "12px", color: "#64748b", marginTop: "8px" }}
              >
                Số điện thoại: <strong>0912.345.678</strong>
              </div>
            </div>
          )}

          {/* 4. QUẸT THẺ */}
          {paymentMethod === "CARD" && (
            <div
              style={{
                textAlign: "center",
                padding: "24px 0",
                background: "#fff",
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
              }}
            >
              <div style={{ fontSize: "42px", marginBottom: "8px" }}>💳</div>
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "14px",
                  color: "#0f172a",
                }}
              >
                Vui lòng quẹt hoặc chạm thẻ vào máy POS
              </div>
              <div
                style={{ fontSize: "12px", color: "#64748b", marginTop: "6px" }}
              >
                Chấp nhận Napas, Visa, Mastercard
              </div>
            </div>
          )}
        </div>

        {/* Nút hành động */}
        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              background: "#fff",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            Hủy Bỏ
          </button>
          <button
            onClick={handleCheckout}
            style={{
              padding: "10px 22px",
              borderRadius: "8px",
              border: "none",
              background: "#16a34a",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            Hoàn Tất Đơn Hàng
          </button>
        </div>
      </div>
    </div>
  );
}
