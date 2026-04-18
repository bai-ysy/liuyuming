import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Book, BookState } from '../types/book';

const initialState: BookState = {
  books: [
    { id: '1', title: 'JavaScript 高级程序设计', price: 89, category: '编程', description: '前端必读经典' },
    { id: '2', title: '深入理解 TypeScript', price: 69, category: '编程', description: 'TS 从入门到精通' },
  ],
  modal: {
    isAddOpen: false,
    isEditOpen: false,
    currentBook: null,
  },
  selectedIds: [],
  sortBy: 'title',
  cart: [],
};

const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    openAddModal: (state) => {
      state.modal.isAddOpen = true;
    },
    closeAddModal: (state) => {
      state.modal.isAddOpen = false;
    },
    openEditModal: (state, action: PayloadAction<Book>) => {
      state.modal.isEditOpen = true;
      state.modal.currentBook = action.payload;
    },
    closeEditModal: (state) => {
      state.modal.isEditOpen = false;
      state.modal.currentBook = null;
    },
    addBook: (state, action: PayloadAction<Omit<Book, 'id'>>) => {
      state.books.push({ ...action.payload, id: Date.now().toString() });
    },
    updateBook: (state, action: PayloadAction<Book>) => {
      const index = state.books.findIndex(b => b.id === action.payload.id);
      if (index !== -1) state.books[index] = action.payload;
    },
    deleteBook: (state, action: PayloadAction<string>) => {
      state.books = state.books.filter(b => b.id !== action.payload);
      state.selectedIds = state.selectedIds.filter(id => id !== action.payload);
    },
    batchDeleteBooks: (state) => {
      state.books = state.books.filter(b => !state.selectedIds.includes(b.id));
      state.selectedIds = [];
    },
    toggleSelectBook: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.selectedIds = state.selectedIds.includes(id)
        ? state.selectedIds.filter(i => i !== id)
        : [...state.selectedIds, id];
    },
    toggleSelectAll: (state) => {
      state.selectedIds = state.selectedIds.length === state.books.length
        ? []
        : state.books.map(b => b.id);
    },
    setSortBy: (state, action: PayloadAction<'title' | 'price'>) => {
      state.sortBy = action.payload;
    },
    addToCart: (state, action: PayloadAction<Book>) => {
      const exist = state.cart.find(i => i.id === action.payload.id);
      if (!exist) state.cart.push(action.payload);
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter(i => i.id !== action.payload);
    },
    clearCart: (state) => {
      state.cart = [];
    },
  },
});

export const {
  openAddModal,
  closeAddModal,
  openEditModal,
  closeEditModal,
  addBook,
  updateBook,
  deleteBook,
  batchDeleteBooks,
  toggleSelectBook,
  toggleSelectAll,
  setSortBy,
  addToCart,
  removeFromCart,
  clearCart,
} = bookSlice.actions;

export default bookSlice.reducer;