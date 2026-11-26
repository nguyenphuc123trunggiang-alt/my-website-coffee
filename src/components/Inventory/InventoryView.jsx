import React, { useState } from "react";
import { useStore } from "../../context/StoreContext";
import { INITIAL_BRANCHES } from "../../data/mockData";

export default function InventoryView() {
  const { state, dispatch } = useStore();
  const currentBranch = INITIAL_BRANCHES.find(
    (b) => b.id === state.currentBranchId,
  );

  // Form nhập thêm kho
  const [showRestockForm, setShowRestockForm] = useState(false);
  const [selectedKey, setSelectedKey] = useState("teaLeaves");
  const [restockAmount, setRestockAmount] = useState("");

  const handleRestock = (e) => {
    e.preventDefault();
    if (!restockAmount || Number(restockAmount) <= 0) return;

    dispatch({
      type: "RESTOCK_INVENTORY",
      payload: {
        branchId: state.currentBranchId,
        key: selectedKey,
        amount: Number(restockAmount),
      },
    });

    setRestockAmount("");
    setShowRestockForm(false);
  };

  const inventoryList = Object.entries(
    state.inventory[state.currentBranchId] || {},
  );

  return (
    <div
      style={{
        background: "#fff",
        padding: "24px",
        borderRadius: "12px",
        border: "1px solid #e2e8f0",
      }}
    >
      {/* Header kho & Nút nhập thêm */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: "18px" }}>
            Tồn Kho Nguyên Liệu: {currentBranch?.name}
          </h2>
          <p
            style={{ margin: "4px 0 0 0", color: "#64748b", fontSize: "13px" }}
          >
            Tự động trừ định lượng khi bán. Giám sát bởi:{" "}
            <strong>Nguyễn Hoàng Phúc</strong>
          </p>
        </div>

        <button
          onClick={() => setShowRestockForm(!showRestockForm)}
          style={{
            background: "#854d0e",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "13px",
            cursor: "pointer",
          }}
        >
          {showRestockForm ? "✕ Đóng Nhập Kho" : "➕ Nhập Thêm Nguyên Liệu"}
        </button>
      </div>

      {/* Form popup nhập kho nhanh */}
      {showRestockForm && (
        <form
          onSubmit={handleRestock}
          style={{
            background: "#fdfbf7",
            padding: "16px",
            borderRadius: "8px",
            border: "1px solid #e7dfd5",
            marginBottom: "20px",
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap",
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
              Chọn nguyên liệu:
            </label>
            <select
              value={selectedKey}
              onChange={(e) => setSelectedKey(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
                outline: "none",
              }}
            >
              {inventoryList.map(([k, item]) => (
                <option key={k} value={k}>
                  {item.name}
                </option>
              ))}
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
              Số lượng nhập thêm:
            </label>
            <input
              type="number"
              placeholder="VD: 5000"
              value={restockAmount}
              onChange={(e) => setRestockAmount(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
                outline: "none",
                width: "140px",
              }}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: "20px",
              background: "#16a34a",
              color: "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Xác Nhận Nhập
          </button>
        </form>
      )}

      {/* Bảng tồn kho */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          fontSize: "14px",
        }}
      >
        <thead>
          <tr
            style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}
          >
            <th style={{ padding: "12px" }}>Tên Nguyên Vật Liệu</th>
            <th style={{ padding: "12px" }}>Tồn Hiện Tại</th>
            <th style={{ padding: "12px" }}>Mức An Toàn Tối Thiểu</th>
            <th style={{ padding: "12px" }}>Trạng Thái</th>
          </tr>
        </thead>
        <tbody>
          {inventoryList.map(([key, item]) => {
            const isLow = item.qty <= item.min;
            return (
              <tr key={key} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "12px", fontWeight: 600 }}>
                  {item.name}
                </td>
                <td
                  style={{
                    padding: "12px",
                    fontWeight: "bold",
                    color: isLow ? "#dc2626" : "#0f172a",
                  }}
                >
                  {item.qty.toLocaleString("vi-VN")}
                </td>
                <td style={{ padding: "12px", color: "#64748b" }}>
                  {item.min.toLocaleString("vi-VN")}
                </td>
                <td style={{ padding: "12px" }}>
                  <span
                    style={{
                      padding: "4px 8px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: "bold",
                      background: isLow ? "#fee2e2" : "#dcfce7",
                      color: isLow ? "#dc2626" : "#16a34a",
                    }}
                  >
                    {isLow ? "⚠️ Cảnh báo nhập hàng" : "✓ Ổn định"}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
