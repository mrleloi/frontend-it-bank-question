// src/infrastructure/store/slices/uiSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "warning" | "info";
  duration?: number;
}

interface Modal {
  id: string;
  component: string;
  props?: any;
}

interface UIState {
  toasts: Toast[];
  modals: Modal[];
  sidebar: {
    isOpen: boolean;
    collapsed: boolean;
  };
  theme: "light" | "dark";
  loading: {
    global: boolean;
    components: Record<string, boolean>;
  };
}

const initialState: UIState = {
  toasts: [],
  modals: [],
  sidebar: {
    isOpen: true,
    collapsed: false,
  },
  theme: "light",
  loading: {
    global: false,
    components: {},
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // Toast management
    addToast: (state, action: PayloadAction<Omit<Toast, "id">>) => {
      const toast: Toast = {
        id: `toast-${Date.now()}-${Math.random()}`,
        ...action.payload,
      };
      state.toasts.push(toast);
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter(
        (toast) => toast.id !== action.payload,
      );
    },
    clearToasts: (state) => {
      state.toasts = [];
    },

    // Modal management
    openModal: (state, action: PayloadAction<Omit<Modal, "id">>) => {
      const modal: Modal = {
        id: `modal-${Date.now()}-${Math.random()}`,
        ...action.payload,
      };
      state.modals.push(modal);
    },
    closeModal: (state, action: PayloadAction<string>) => {
      state.modals = state.modals.filter(
        (modal) => modal.id !== action.payload,
      );
    },
    closeAllModals: (state) => {
      state.modals = [];
    },

    // Sidebar
    toggleSidebar: (state) => {
      state.sidebar.isOpen = !state.sidebar.isOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebar.isOpen = action.payload;
    },
    toggleSidebarCollapsed: (state) => {
      state.sidebar.collapsed = !state.sidebar.collapsed;
    },

    // Theme
    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },

    // Loading states
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.global = action.payload;
    },
    setComponentLoading: (
      state,
      action: PayloadAction<{ component: string; loading: boolean }>,
    ) => {
      const { component, loading } = action.payload;
      if (loading) {
        state.loading.components[component] = true;
      } else {
        delete state.loading.components[component];
      }
    },
  },
});

export const {
  addToast,
  removeToast,
  clearToasts,
  openModal,
  closeModal,
  closeAllModals,
  toggleSidebar,
  setSidebarOpen,
  toggleSidebarCollapsed,
  setTheme,
  toggleTheme,
  setGlobalLoading,
  setComponentLoading,
} = uiSlice.actions;

export default uiSlice.reducer;
