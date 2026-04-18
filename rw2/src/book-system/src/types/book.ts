export interface Book {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
}

export interface ModalState {
  isAddOpen: boolean;
  isEditOpen: boolean;
  currentBook: Book | null;
}

export interface BookState {
  books: Book[];
  modal: ModalState;
  selectedIds: string[];
  sortBy: 'title' | 'price';
  cart: Book[];
}