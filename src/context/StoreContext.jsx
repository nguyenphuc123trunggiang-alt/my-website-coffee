import React, { createContext, useContext, useReducer } from "react";
import { INITIAL_INVENTORY, PRODUCTS, STAFF_LIST } from "../data/mockData";

const StoreContext = createContext();

const initialState = {
  currentBranchId: "b_qb",
  searchQuery: "",
  auth: null,
  cart: [],
  customer: { name: "Khách Vãng Lai", phone: "0000000000", rank: "Thường" },
  products: PRODUCTS,
  inventory: INITIAL_INVENTORY,
  staffList: STAFF_LIST,
  orders: [
    {
      id: "HD-982101",
      branchId: "b_qb",
      createdAt: "11/10/2026 14:22:15",
      cashier: "Trần Bảo Ngọc (Thu ngân Ca sáng)",
      customerName: "Khách Vãng Lai",
      customerPhone: "0000000000",
      paymentMethod: "VIETQR",
      items: [
        {
          product: PRODUCTS[0],
          quantity: 2,
          sugar: 70,
          ice: 100,
          toppings: ["Trân châu hoàng kim"],
        },
        {
          product: PRODUCTS[1],
          quantity: 1,
          sugar: 100,
          ice: 100,
          toppings: [],
        },
      ],
      totalAmount: 135000,
      paidAmount: 135000,
      changeAmount: 0,
    },
  ],
};

function storeReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, auth: action.payload };

    case "LOGOUT":
      return {
        ...state,
        auth: null,
        customer: {
          name: "Khách Vãng Lai",
          phone: "0000000000",
          rank: "Thường",
        },
      };

    case "SET_SEARCH_QUERY":
      return { ...state, searchQuery: action.payload };

    case "CHANGE_BRANCH":
      return { ...state, currentBranchId: action.payload, cart: [] };

    case "SET_CUSTOMER":
      return { ...state, customer: action.payload };

    case "ADD_TO_CART":
      return { ...state, cart: [...state.cart, action.payload] };

    case "UPDATE_QUANTITY": {
      const newCart = [...state.cart];
      if (action.payload.quantity <= 0) {
        newCart.splice(action.payload.index, 1);
      } else {
        newCart[action.payload.index].quantity = action.payload.quantity;
      }
      return { ...state, cart: newCart };
    }

    case "CLEAR_CART":
      return { ...state, cart: [] };

    // THÊM MÓN MỚI VÀO MENU
    case "ADD_PRODUCT":
      return { ...state, products: [action.payload, ...state.products] };

    // NHẬP THÊM / CẬP NHẬT KHO NGUYÊN LIỆU
    case "RESTOCK_INVENTORY": {
      const { branchId, key, amount, newName, minSafe } = action.payload;
      const bInv = { ...state.inventory[branchId] };
      if (bInv[key]) {
        bInv[key] = {
          ...bInv[key],
          qty: bInv[key].qty + Number(amount),
        };
      } else {
        bInv[key] = {
          name: newName || key,
          qty: Number(amount),
          min: Number(minSafe || 1000),
        };
      }
      return {
        ...state,
        inventory: {
          ...state.inventory,
          [branchId]: bInv,
        },
      };
    }

    // THÊM NHÂN VIÊN MỚI
    case "ADD_STAFF":
      return { ...state, staffList: [...state.staffList, action.payload] };

    case "COMPLETE_ORDER": {
      const { paymentMethod, paidAmount, changeAmount, cashierName } =
        action.payload;
      const now = new Date();
      const timestamp =
        now.toLocaleDateString("vi-VN") + " " + now.toLocaleTimeString("vi-VN");
      const total = state.cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      );

      const newOrder = {
        id: `HD-${Math.floor(100000 + Math.random() * 900000)}`,
        branchId: state.currentBranchId,
        createdAt: timestamp,
        cashier: cashierName,
        customerName: state.customer.name,
        customerPhone: state.customer.phone,
        paymentMethod,
        items: [...state.cart],
        totalAmount: total,
        paidAmount,
        changeAmount,
      };

      // Trừ BOM
      const currentBranchInv = { ...state.inventory[state.currentBranchId] };
      state.cart.forEach((item) => {
        const recipe = item.product.recipe || {};
        const qty = item.quantity;
        Object.keys(recipe).forEach((ing) => {
          if (currentBranchInv[ing]) {
            currentBranchInv[ing] = {
              ...currentBranchInv[ing],
              qty: Math.max(0, currentBranchInv[ing].qty - recipe[ing] * qty),
            };
          }
        });
      });

      return {
        ...state,
        orders: [newOrder, ...state.orders],
        cart: [],
        customer: {
          name: "Khách Vãng Lai",
          phone: "0000000000",
          rank: "Thường",
        },
        inventory: {
          ...state.inventory,
          [state.currentBranchId]: currentBranchInv,
        },
      };
    }

    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState);
  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore phải nằm trong StoreProvider");
  return context;
};
