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
    <div style={itemStyle} onClick={() => dispatch(openEditModal(book))}>
      <input
        type="checkbox"
        checked={selectedIds.includes(book.id)}
        onClick={(e) => e.stopPropagation()} // 阻止触发编辑
        onChange={() => dispatch(toggleSelectBook(book.id))}
      />
      <div style={infoStyle}>
        <h4>{book.title}</h4>
        <p>价格：¥{book.price}</p>
        <p>分类：{book.category}</p>
      </div>
    </div>
  );
};

const itemStyle = { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #eee', borderRadius: '8px', cursor: 'pointer' };
const infoStyle = { flex: 1 };

export default BookItem;