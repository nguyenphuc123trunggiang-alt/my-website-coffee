import React, { useEffect, useState } from "react";
import { StoreProvider, useStore } from "./context/StoreContext";
import Header from "./components/Header";
import HomeView from "./components/Home/HomeView";
import POSView from "./components/POS/POSView";
import ManagersView from "./components/Managers/ManagersView";
import InventoryView from "./components/Inventory/InventoryView";
import HistoryView from "./components/History/HistoryView";
import ReportsView from "./components/Reports/ReportsView";
import ReceiptModal from "./components/Modals/ReceiptModal";
import SocialSidebarDrawer from "./components/Social/SocialSidebarDrawer";

function MainApp() {
  const [activeTab, setActiveTab] = useState("pos");
  const [viewingReceipt, setViewingReceipt] = useState(null);
  const [isSocialOpen, setIsSocialOpen] = useState(false); // Quản lý bật/tắt Drawer
  const { state } = useStore();

  const publicTabs = [
    { key: "home", label: "🏠 Trang Chủ" },
    { key: "pos", label: "🛒 Quầy POS Bán Hàng" },
  ];

  const adminTabs = [
    { key: "managers", label: "👑 Ban Quản Trị (3 Quản Lý)" },
    { key: "inventory", label: "📦 Kho Nguyên Liệu (BOM)" },
    { key: "history", label: "🧾 Lịch Sử Đơn Hàng" },
    { key: "reports", label: "📊 Báo Cáo Doanh Thu" },
  ];

  const tabs =
    state.auth?.role === "admin" ? [...publicTabs, ...adminTabs] : publicTabs;

  useEffect(() => {
    if (state.auth?.role !== "admin" && adminTabs.some((tab) => tab.key === activeTab)) {
      setActiveTab("pos");
    }
  }, [state.auth, activeTab]);

  return (
    <div
      style={{
        fontFamily: "Segoe UI, -apple-system, sans-serif",
        backgroundColor: "#f5efe6",
        minHeight: "100vh",
        width: "100%",
        color: "#2b1810",
        boxSizing: "border-box",
      }}
    >
      <Header />

      {/* THANH MENU ĐIỀU HƯỚNG TRẮNG CÓ NÚT QUẢN LÝ MẠNG XÃ HỘI Ở GÓC PHẢI */}
      <nav
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e7dfd5",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 24px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* Bên trái: Danh sách các tab chính */}
        <div style={{ display: "flex", gap: "8px" }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: "14px 16px",
                border: "none",
                background: "none",
                fontSize: "13px",
                fontWeight: activeTab === tab.key ? "bold" : "normal",
                color: activeTab === tab.key ? "#854d0e" : "#78716c",
                borderBottom:
                  activeTab === tab.key
                    ? "3px solid #854d0e"
                    : "3px solid transparent",
                cursor: "pointer",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* VỊ TRÍ VẼ MÀU VÀNG: NÚT QUẢN LÝ BÀI ĐĂNG MẠNG XÃ HỘI */}
        {state.auth?.role === "admin" && (
          <div>
            <button
              onClick={() => setIsSocialOpen(true)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 14px",
                backgroundColor: "#fef3c7",
                color: "#854d0e",
                border: "1px solid #fde68a",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "all 0.2s",
                boxShadow: "0 2px 5px rgba(217, 119, 6, 0.15)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#fde68a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#fef3c7";
              }}
            >
              <span>📢</span>
              <span>Quản Lý Mạng Xã Hội (FB • IG • Zalo)</span>
            </button>
          </div>
        )}
      </nav>

      {/* VÙNG NỘI DUNG CHÍNH */}
      <main style={{ padding: "24px", width: "100%", boxSizing: "border-box" }}>
        {activeTab === "home" && (
          <HomeView onGoToPOS={() => setActiveTab("pos")} />
        )}
        {activeTab === "pos" && (
          <POSView onOrderSuccess={(ord) => setViewingReceipt(ord)} />
        )}
        {activeTab === "managers" && <ManagersView />}
        {activeTab === "inventory" && <InventoryView />}
        {activeTab === "history" && (
          <HistoryView onSelectReceipt={(ord) => setViewingReceipt(ord)} />
        )}
        {activeTab === "reports" && <ReportsView />}
      </main>

      {/* HÓA ĐƠN POPUP */}
      {viewingReceipt && (
        <ReceiptModal
          receipt={viewingReceipt}
          onClose={() => setViewingReceipt(null)}
        />
      )}

      {/* THANH SIDEBAR TRƯỢT BÊN PHẢI CHO MẠNG XÃ HỘI */}
      <SocialSidebarDrawer
        isOpen={isSocialOpen}
        onClose={() => setIsSocialOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <MainApp />
    </StoreProvider>
  );
}
