import { useDispatch, useSelector } from 'react-redux';
import { openAddModal, batchDeleteBooks, toggleSelectAll, setSortBy } from './store/bookSlice';
import { AppDispatch, RootState } from './store';
import BookList from './components/BookList';
import AddBookModal from './components/AddBookModal';
import EditBookModal from './components/EditBookModal';

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedIds, sortBy } = useSelector((state: RootState) => state.books);

  return (
    <div style={appStyle}>
      <h1 style={titleStyle}>线上图书管理系统</h1>

      {/* 顶部操作栏 */}
      <div style={toolbarStyle}>
        <button style={addBtn} onClick={() => dispatch(openAddModal())}>
          ➕ 添加书籍
        </button>

        <div style={rightTools}>
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value as 'title' | 'price'))}
          >
            <option value="title">按书名排序</option>
            <option value="price">按价格排序</option>
          </select>

          <button onClick={() => dispatch(toggleSelectAll())}>
            全选/取消
          </button>

          <button
            style={batchDelBtn}
            disabled={selectedIds.length === 0}
            onClick={() => {
              if (confirm(`确定删除选中的 ${selectedIds.length} 本书？`)) {
                dispatch(batchDeleteBooks());
              }
            }}
          >
            批量删除
          </button>
        </div>
      </div>

      {/* 书籍列表 */}
      <BookList />

      {/* 弹窗 */}
      <AddBookModal />
      <EditBookModal />
    </div>
  );
}

// 全局样式
const appStyle = { maxWidth: '1000px', margin: '0 auto', padding: '24px' };
const titleStyle = { textAlign: 'center' as const, marginBottom: '24px' };
const toolbarStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' };
const addBtn = { background: '#2196F3', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' };
const rightTools = { display: 'flex', gap: '12px' };
const batchDelBtn = { background: '#ff4444', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' };

export default App;