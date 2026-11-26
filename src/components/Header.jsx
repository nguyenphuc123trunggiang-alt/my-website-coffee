import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { INITIAL_BRANCHES, STAFF_LIST } from "../data/mockData";
import LoginModal from "./Modals/LoginModal";

export default function Header() {
  const { state, dispatch } = useStore();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const currentCashier = (() => {
    const staff = STAFF_LIST.find((s) => s.branchId === state.currentBranchId);
    return staff ? `${staff.name} (${staff.role})` : "Quản Lý Trực Ca";
  })();

  return (
    <>
      <header
        style={{
          backgroundColor: "#2b1810",
          color: "#fff",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
          borderBottom: "2px solid #452417",
          boxSizing: "border-box",
          width: "100%",
        }}
      >
        {/* 1. KHỐI TRÁI: LOGO & BAN QUẢN TRỊ */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: "26px" }}>☕🧋</span>
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "17px",
                fontWeight: "bold",
                color: "#fef3c7",
              }}
            >
              HỆ THỐNG QUẢN LÝ CHUỖI TRÀ SỮA & CÀ PHÊ
            </h1>
            <p style={{ margin: 0, fontSize: "11px", color: "#d6c7b2" }}>
              Ban Quản Trị:{" "}
              <strong style={{ color: "#fbbf24" }}>Nguyễn Tấn Du</strong> •{" "}
              <strong style={{ color: "#fbbf24" }}>Nguyễn Hoàng Phúc</strong> •{" "}
              <strong style={{ color: "#fbbf24" }}>Lê Nguyễn Chí Trung</strong>
            </p>
          </div>
        </div>

        {/* 2. KHỐI GIỮA: TÌM KIẾM */}
        <div style={{ flex: "1", maxWidth: "440px", margin: "0 8px" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                position: "absolute",
                left: "14px",
                fontSize: "14px",
                color: "#a8a29e",
              }}
            >
              🔍
            </span>
            <input
              type="text"
              placeholder="Tìm kiếm đồ uống, món bánh, hương vị..."
              value={state.searchQuery || ""}
              onChange={(e) =>
                dispatch({ type: "SET_SEARCH_QUERY", payload: e.target.value })
              }
              style={{
                width: "100%",
                padding: "9px 36px 9px 38px",
                borderRadius: "20px",
                border: "1px solid #573425",
                backgroundColor: "#3e2419",
                color: "#fef3c7",
                fontSize: "13px",
                outline: "none",
                boxSizing: "border-box",
                transition: "all 0.2s",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#fbbf24";
                e.target.style.backgroundColor = "#4a2c1f";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#573425";
                e.target.style.backgroundColor = "#3e2419";
              }}
            />
            {state.searchQuery && (
              <button
                onClick={() =>
                  dispatch({ type: "SET_SEARCH_QUERY", payload: "" })
                }
                style={{
                  position: "absolute",
                  right: "12px",
                  background: "none",
                  border: "none",
                  color: "#a8a29e",
                  cursor: "pointer",
                  fontSize: "13px",
                  padding: "2px 4px",
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 3. KHỐI PHẢI: CHI NHÁNH, THU NGÂN & NÚT ĐĂNG NHẬP */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "#3e2419",
              padding: "6px 10px",
              borderRadius: "8px",
              border: "1px solid #573425",
            }}
          >
            <span style={{ fontSize: "12px", color: "#d6c7b2" }}>
              📍 Chi nhánh:
            </span>
            <select
              value={state.currentBranchId}
              onChange={(e) =>
                dispatch({ type: "CHANGE_BRANCH", payload: e.target.value })
              }
              style={{
                background: "#2b1810",
                color: "#fef3c7",
                border: "1px solid #784732",
                borderRadius: "6px",
                padding: "4px 6px",
                fontSize: "12px",
                fontWeight: "bold",
                outline: "none",
              }}
            >
              {INITIAL_BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              fontSize: "12px",
              background: "#3e2419",
              padding: "6px 10px",
              borderRadius: "8px",
              border: "1px solid #573425",
            }}
          >
            👤 Thu ngân:{" "}
            <span style={{ color: "#f59e0b", fontWeight: 600 }}>
              {currentCashier}
            </span>
          </div>

          {state.auth ? (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  maxWidth: "180px",
                  fontSize: "12px",
                  background: "#3e2419",
                  padding: "7px 10px",
                  borderRadius: "8px",
                  border: "1px solid #573425",
                }}
              >
                {state.auth.role === "admin" ? "👑" : "🎁"}{" "}
                <strong style={{ color: "#fbbf24" }}>{state.auth.name}</strong>
              </div>
              <button
                onClick={() => dispatch({ type: "LOGOUT" })}
                style={{
                  background: "#6b7280",
                  color: "#fff",
                  border: "none",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              style={{
                background: "#d97706",
                color: "#fff",
                border: "none",
                padding: "7px 14px",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: "bold",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                boxShadow: "0 2px 6px rgba(217, 119, 6, 0.4)",
              }}
            >
              👤 Đăng Nhập
            </button>
          )}
        </div>
      </header>

      {/* Hiển thị Popup Modal Đăng Nhập */}
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </>
  );
}
