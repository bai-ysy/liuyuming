// 书籍基础类型
export interface Book {
    id: string;
    title: string;
    price: number;
    category: string;
    description: string;
  }
  
  // 弹窗状态类型
  export interface ModalState {
    isAddOpen: boolean;
    isEditOpen: boolean;
    currentBook: Book | null;
  }
  
  // Redux 状态类型
  export interface BookState {
    books: Book[];
    modal: ModalState;
    selectedIds: string[]; // 批量删除选中ID
    sortBy: 'title' | 'price'; // 排序字段
  }