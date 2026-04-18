import { useDispatch, useSelector } from 'react-redux';
import { Book } from '../types/book';
import { openEditModal, toggleSelectBook } from '../store/bookSlice';
import { AppDispatch, RootState } from '../store';

interface BookItemProps {
  book: Book;
}

const BookItem = ({ book }: BookItemProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedIds } = useSelector((state: RootState) => state.books);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #eee', borderRadius: '8px', cursor: 'pointer' }} onClick={() => dispatch(openEditModal(book))}>
      <input
        type="checkbox"
        checked={selectedIds.includes(book.id)}
        onClick={(e) => e.stopPropagation()}
        onChange={() => dispatch(toggleSelectBook(book.id))}
      />
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: 0 }}>{book.title}</h4>
        <p style={{ margin: '4px 0 0' }}>价格：¥{book.price} | 分类：{book.category}</p>
      </div>
    </div>
  );
};

export default BookItem;