import React, { useState } from "react";
import { MANAGERS, INITIAL_BRANCHES } from "../../data/mockData";
import { useStore } from "../../context/StoreContext";

export default function ManagersView() {
  const { state, dispatch } = useStore();

  const [staffName, setStaffName] = useState("");
  const [staffRole, setStaffRole] = useState("Thu ngân Ca sáng");
  const [staffBranch, setStaffBranch] = useState("b_qb");
  const [showAddStaffForm, setShowAddStaffForm] = useState(false);

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!staffName) return;

    const newStaff = {
      id: `st_${Date.now()}`,
      name: staffName,
      role: staffRole,
      branchId: staffBranch,
    };

    dispatch({ type: "ADD_STAFF", payload: newStaff });
    setStaffName("");
    setShowAddStaffForm(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* 1. HỘI ĐỒNG QUẢN TRỊ 3 NGƯỜI */}
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "20px", color: "#2b1810" }}>
              Hội Đồng Quản Trị Chuỗi Cửa Hàng
            </h2>
            <p
              style={{
                margin: "4px 0 0 0",
                color: "#64748b",
                fontSize: "14px",
              }}
            >
              3 quản lý cấp cao phụ trách điều hành mạng lưới chi nhánh (Quảng
              Bình, Đà Nẵng, Phú Yên).
            </p>
          </div>
          <span
            style={{
              backgroundColor: "#e0f2fe",
              color: "#0369a1",
              padding: "6px 12px",
              borderRadius: "20px",
              fontSize: "13px",
              fontWeight: "bold",
            }}
          >
            Ban Điều Hành Tổng Chuỗi
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px",
          }}
        >
          {MANAGERS.map((mgr) => (
            <div
              key={mgr.id}
              style={{
                background: "#fff",
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                padding: "20px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  marginBottom: "16px",
                }}
              >
                {/* ẢNH ĐẠI DIỆN BO TRÒN THỰC TẾ */}
                <img
                  src={mgr.avatar}
                  alt={mgr.name}
                  onError={(e) => {
                    e.target.src =
                      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80";
                  }}
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid #e7dfd5",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                    flexShrink: 0,
                  }}
                />

                <div>
                  <h3 style={{ margin: 0, fontSize: "18px", color: "#0f172a" }}>
                    {mgr.name}
                  </h3>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "4px",
                      fontSize: "12px",
                      color: "#854d0e",
                      fontWeight: 600,
                      background: "#fef3c7",
                      padding: "2px 8px",
                      borderRadius: "4px",
                    }}
                  >
                    {mgr.role}
                  </span>
                </div>
              </div>

              <div
                style={{
                  fontSize: "13px",
                  color: "#475569",
                  lineHeight: "1.8",
                  borderTop: "1px solid #f1f5f9",
                  paddingTop: "12px",
                }}
              >
                <div>
                  📞 <strong>Điện thoại:</strong> {mgr.phone}
                </div>
                <div>
                  ✉️ <strong>Email:</strong> {mgr.email}
                </div>
                <div>
                  🏢 <strong>Chi nhánh phụ trách:</strong>{" "}
                  <span style={{ color: "#0f172a", fontWeight: "bold" }}>
                    {mgr.branchAssigned}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: "14px" }}>
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#64748b",
                    marginBottom: "6px",
                  }}
                >
                  QUYỀN HẠN HỆ THỐNG:
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {mgr.permissions.map((perm, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: "#f1f5f9",
                        color: "#334155",
                        fontSize: "11px",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      ✓ {perm}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. QUẢN LÝ NHÂN VIÊN */}
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "24px",
          border: "1px solid #e2e8f0",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: "16px", color: "#0f172a" }}>
              Danh Sách Nhân Viên Thu Ngân Ca Trực
            </h3>
            <p
              style={{
                margin: "4px 0 0 0",
                color: "#64748b",
                fontSize: "13px",
              }}
            >
              Phân công nhân sự theo từng chi nhánh.
            </p>
          </div>
          <button
            onClick={() => setShowAddStaffForm(!showAddStaffForm)}
            style={{
              background: "#16a34a",
              color: "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            {showAddStaffForm ? "✕ Đóng" : "➕ Thêm Nhân Viên Mới"}
          </button>
        </div>

        {showAddStaffForm && (
          <form
            onSubmit={handleAddStaff}
            style={{
              background: "#fdfbf7",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #e7dfd5",
              marginBottom: "16px",
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <div>
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                Họ và tên:
              </label>
              <input
                type="text"
                placeholder="VD: Lê Văn An"
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  outline: "none",
                }}
                required
              />
            </div>
            <div>
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                Ca trực:
              </label>
              <select
                value={staffRole}
                onChange={(e) => setStaffRole(e.target.value)}
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                }}
              >
                <option value="Thu ngân Ca sáng">Thu ngân Ca sáng</option>
                <option value="Thu ngân Ca chiều">Thu ngân Ca chiều</option>
                <option value="Thu ngân Ca tối">Thu ngân Ca tối</option>
                <option value="Thu ngân Toàn thời gian">
                  Thu ngân Toàn thời gian
                </option>
              </select>
            </div>
            <div>
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                Chi nhánh:
              </label>
              <select
                value={staffBranch}
                onChange={(e) => setStaffBranch(e.target.value)}
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                }}
              >
                {INITIAL_BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              style={{
                marginTop: "20px",
                background: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: "6px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Lưu Nhân Viên
            </button>
          </form>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "12px",
          }}
        >
          {(state.staffList || []).map((s) => {
            const b = INITIAL_BRANCHES.find((item) => item.id === s.branchId);
            return (
              <div
                key={s.id}
                style={{
                  border: "1px solid #e2e8f0",
                  padding: "12px",
                  borderRadius: "8px",
                  background: "#fafafa",
                }}
              >
                <div style={{ fontWeight: "bold", color: "#0f172a" }}>
                  {s.name}
                </div>
                <div style={{ fontSize: "12px", color: "#2563eb" }}>
                  {s.role}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#64748b",
                    marginTop: "4px",
                  }}
                >
                  📍 {b?.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
