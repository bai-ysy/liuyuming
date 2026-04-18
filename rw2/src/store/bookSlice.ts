import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Book, BookState } from '../types/book';

// 初始状态
const initialState: BookState = {
  books: [
    // 默认示例数据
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
};

const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    // 打开新增弹窗
    openAddModal: (state) => {
      state.modal.isAddOpen = true;
    },
    // 关闭新增弹窗
    closeAddModal: (state) => {
      state.modal.isAddOpen = false;
    },
    // 打开编辑弹窗
    openEditModal: (state, action: PayloadAction<Book>) => {
      state.modal.isEditOpen = true;
      state.modal.currentBook = action.payload;
    },
    // 关闭编辑弹窗
    closeEditModal: (state) => {
      state.modal.isEditOpen = false;
      state.modal.currentBook = null;
    },
    // 添加书籍
    addBook: (state, action: PayloadAction<Omit<Book, 'id'>>) => {
      const newBook: Book = {
        ...action.payload,
        id: Date.now().toString(),
      };
      state.books.push(newBook);
    },
    // 更新书籍
    updateBook: (state, action: PayloadAction<Book>) => {
      const index = state.books.findIndex(b => b.id === action.payload.id);
      if (index !== -1) state.books[index] = action.payload;
    },
    // 删除单本书籍
    deleteBook: (state, action: PayloadAction<string>) => {
      state.books = state.books.filter(b => b.id !== action.payload);
      // 同步清除选中状态
      state.selectedIds = state.selectedIds.filter(id => id !== action.payload);
    },
    // 批量删除
    batchDeleteBooks: (state) => {
      state.books = state.books.filter(b => !state.selectedIds.includes(b.id));
      state.selectedIds = [];
    },
    // 切换选中状态
    toggleSelectBook: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.selectedIds = state.selectedIds.includes(id)
        ? state.selectedIds.filter(i => i !== id)
        : [...state.selectedIds, id];
    },
    // 全选/取消全选
    toggleSelectAll: (state) => {
      state.selectedIds = state.selectedIds.length === state.books.length
        ? []
        : state.books.map(b => b.id);
    },
    // 设置排序方式
    setSortBy: (state, action: PayloadAction<'title' | 'price'>) => {
      state.sortBy = action.payload;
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
} = bookSlice.actions;

export default bookSlice.reducer;