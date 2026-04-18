import { useSelector } from 'react-redux';
import { RootState } from '../store';
import BookItem from './BookItem';

const BookList = () => {
  const { books, sortBy } = useSelector((state: RootState) => state.books);

  const sortedBooks = [...books].sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    if (sortBy === 'price') return a.price - b.price;
    return 0;
  });

  if (sortedBooks.length === 0) {
    return <div style={{ textAlign: 'center' as 'center', padding: '40px', color: '#666' }}>暂无书籍</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column' as 'column', gap: '12px', marginTop: '20px' }}>
      {sortedBooks.map(book => (
        <BookItem key={book.id} book={book} />
      ))}
    </div>
  );
};

export default BookList;