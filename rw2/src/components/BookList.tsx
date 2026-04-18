import { useSelector } from 'react-redux';
import { RootState } from '../store';
import BookItem from './BookItem';

const BookList = () => {
  const { books, sortBy } = useSelector((state: RootState) => state.books);

  // 排序逻辑
  const sortedBooks = [...books].sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    if (sortBy === 'price') return a.price - b.price;
    return 0;
  });

  if (sortedBooks.length === 0) {
    return <div style={emptyStyle}>暂无书籍</div>;
  }

  return (
    <div style={listStyle}>
      {sortedBooks.map(book => (
        <BookItem key={book.id} book={book} />
      ))}
    </div>
  );
};

const listStyle = { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' };
const emptyStyle = { textAlign: 'center', padding: '40px', color: '#666' };

export default BookList;