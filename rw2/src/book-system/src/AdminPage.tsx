import { useDispatch, useSelector } from 'react-redux';
import { openAddModal, batchDeleteBooks, toggleSelectAll, setSortBy } from './store/bookSlice';
import { AppDispatch, RootState } from './store';
import BookList from './components/BookList';
import AddBookModal from './components/AddBookModal';
import EditBookModal from './components/EditBookModal';

export default function AdminPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedIds, sortBy } = useSelector((s: RootState) => s.books);

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 20px' }}>
      <h1 style={{ textAlign: 'center' }}>图书管理后台</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button style={{ background: '#2196F3', color: 'white', border: 'none', padding: '8px 16px', borderRadius: 6 }} onClick={() => dispatch(openAddModal())}>
          ➕ 添加书籍
        </button>

        <div style={{ display: 'flex', gap: 8 }}>
          <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value as any))}>
            <option value="title">按书名</option>
            <option value="price">按价格</option>
          </select>
          <button onClick={() => dispatch(toggleSelectAll())}>全选</button>
          <button
            style={{ background: '#ff4444', color: 'white', border: 'none', borderRadius: 6, padding: '6px 12px' }}
            disabled={selectedIds.length === 0}
            onClick={() => {
              if (confirm('确定删除？')) dispatch(batchDeleteBooks());
            }}
          >批量删除</button>
        </div>
      </div>

      <BookList />
      <AddBookModal />
      <EditBookModal />
    </div>
  );
}