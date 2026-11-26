import React, { useState } from "react";
import { INITIAL_BRANCHES } from "../../data/mockData";
import { useStore } from "../../context/StoreContext";
import ProductCard from "./ProductCard";
import CartPanel from "./CartPanel";
import CustomizeModal from "../Modals/CustomizeModal";
import PaymentModal from "../Modals/PaymentModal";

export default function POSView({ onOrderSuccess }) {
  const { state, dispatch } = useStore();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [customizingProduct, setCustomizingProduct] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Form Thêm Món Mới
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProductName, setNewProductName] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [newProductCat, setNewProductCat] = useState("tra_sua");
  const [newProductIcon, setNewProductIcon] = useState("🧋");

  const currentBranch = INITIAL_BRANCHES.find(
    (b) => b.id === state.currentBranchId,
  );

  // Lọc sản phẩm
  const query = (state.searchQuery || "").trim().toLowerCase();
  const filteredProducts = (state.products || []).filter((p) => {
    const matchesCategory =
      selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch = !query || p.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { key: "all", label: "Tất Cả" },
    { key: "tra_sua", label: "🧋 Trà Sữa" },
    { key: "ca_phe", label: "☕ Cà Phê" },
    { key: "tra_trai_cay", label: "🍑 Trà Trái Cây" },
    { key: "da_xay", label: "🍧 Đá Xay & Matcha" },
    { key: "banh", label: "🥐 Bánh & Ăn Kèm" },
  ];

  const handleAddNewProduct = (e) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice) return;

    const newProd = {
      id: `p_${Date.now()}`,
      name: newProductName,
      category: newProductCat,
      price: Number(newProductPrice),
      icon: newProductIcon,
      recipe: { freshMilk: 80, syrup: 20 },
    };

    dispatch({ type: "ADD_PRODUCT", payload: newProd });
    setNewProductName("");
    setNewProductPrice("");
    setShowAddProductModal(false);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 420px",
        gap: "24px",
        width: "100%",
      }}
    >
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "18px", color: "#2b1810" }}>
            Menu Đồ Uống & Bánh - {currentBranch?.name} (
            {filteredProducts.length} món)
          </h2>

          <button
            onClick={() => setShowAddProductModal(true)}
            style={{
              background: "#854d0e",
              color: "#fff",
              border: "none",
              padding: "8px 14px",
              borderRadius: "6px",
              fontWeight: "bold",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            ➕ Thêm Món Mới
          </button>
        </div>

        {/* Nút lọc danh mục */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "16px",
            flexWrap: "wrap",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              style={{
                padding: "8px 14px",
                borderRadius: "8px",
                border: "1px solid #e7dfd5",
                background:
                  selectedCategory === cat.key ? "#854d0e" : "#ffffff",
                color: selectedCategory === cat.key ? "#ffffff" : "#44403c",
                fontWeight: selectedCategory === cat.key ? "bold" : "normal",
                cursor: "pointer",
                fontSize: "13px",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Lưới hiển thị các món */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              background: "#fff",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
              color: "#78716c",
              border: "1px solid #e7dfd5",
            }}
          >
            Không tìm thấy sản phẩm nào khớp với từ khóa "{state.searchQuery}".
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onSelect={setCustomizingProduct}
              />
            ))}
          </div>
        )}
      </div>

      <CartPanel onOpenCheckout={() => setShowPaymentModal(true)} />

      {/* Modal Thêm Món Mới */}
      {showAddProductModal && (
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
          <form
            onSubmit={handleAddNewProduct}
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "12px",
              width: "360px",
            }}
          >
            <h3 style={{ margin: "0 0 14px 0", fontSize: "16px" }}>
              Thêm Món Mới Vào Menu
            </h3>
            <div style={{ marginBottom: "10px" }}>
              <label style={{ fontSize: "12px", fontWeight: "bold" }}>
                Tên món:
              </label>
              <input
                type="text"
                value={newProductName}
                onChange={(e) => setNewProductName(e.target.value)}
                placeholder="VD: Trà Xanh Hoa Nhài"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  marginTop: "4px",
                  boxSizing: "border-box",
                }}
                required
              />
            </div>
            <div style={{ marginBottom: "10px" }}>
              <label style={{ fontSize: "12px", fontWeight: "bold" }}>
                Giá bán (VNĐ):
              </label>
              <input
                type="number"
                value={newProductPrice}
                onChange={(e) => setNewProductPrice(e.target.value)}
                placeholder="VD: 45000"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  marginTop: "4px",
                  boxSizing: "border-box",
                }}
                required
              />
            </div>
            <div style={{ marginBottom: "10px" }}>
              <label style={{ fontSize: "12px", fontWeight: "bold" }}>
                Danh mục:
              </label>
              <select
                value={newProductCat}
                onChange={(e) => setNewProductCat(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  marginTop: "4px",
                }}
              >
                <option value="tra_sua">Trà Sữa</option>
                <option value="ca_phe">Cà Phê</option>
                <option value="tra_trai_cay">Trà Trái Cây</option>
                <option value="da_xay">Đá Xay & Matcha</option>
                <option value="banh">Bánh & Ăn Kèm</option>
              </select>
            </div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontSize: "12px", fontWeight: "bold" }}>
                Biểu tượng icon:
              </label>
              <input
                type="text"
                value={newProductIcon}
                onChange={(e) => setNewProductIcon(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  marginTop: "4px",
                  boxSizing: "border-box",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "8px",
              }}
            >
              <button
                type="button"
                onClick={() => setShowAddProductModal(false)}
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
                type="submit"
                style={{
                  padding: "8px 16px",
                  borderRadius: "6px",
                  border: "none",
                  background: "#16a34a",
                  color: "#fff",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Lưu Món
              </button>
            </div>
          </form>
        </div>
      )}

      {customizingProduct && (
        <CustomizeModal
          product={customizingProduct}
          onClose={() => setCustomizingProduct(null)}
        />
      )}

      {showPaymentModal && (
        <PaymentModal
          onClose={() => setShowPaymentModal(false)}
          onSuccess={() => {
            setShowPaymentModal(false);
            onOrderSuccess(state.orders[0]);
          }}
        />
      )}
    </div>
  );
}
