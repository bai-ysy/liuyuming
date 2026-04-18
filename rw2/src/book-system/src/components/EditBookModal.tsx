import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeEditModal, updateBook, deleteBook } from '../store/bookSlice';
import { AppDispatch, RootState } from '../store';

const EditBookModal = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isEditOpen, currentBook } = useSelector((state: RootState) => state.books.modal);

  const [form, setForm] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
  });

  useEffect(() => {
    if (currentBook) {
      setForm({
        title: currentBook.title,
        price: String(currentBook.price),
        category: currentBook.category,
        description: currentBook.description,
      });
    }
  }, [currentBook]);

  const handleClose = () => {
    dispatch(closeEditModal());
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentBook) return;

    dispatch(updateBook({
      ...currentBook,
      title: form.title,
      price: Number(form.price),
      category: form.category,
      description: form.description,
    }));
    handleClose();
  };

  const handleDelete = () => {
    if (!currentBook) return;
    if (confirm('确定删除该书籍？')) {
      dispatch(deleteBook(currentBook.id));
      handleClose();
    }
  };

  if (!isEditOpen || !currentBook) return null;

  return (
    <div style={{ position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', padding: '24px', borderRadius: '8px', width: '400px' }}>
        <h3>编辑书籍</h3>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column' as 'column', gap: '12px', marginTop: '16px' }}>
          <input placeholder="书名" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input type="number" placeholder="价格" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input placeholder="分类" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
          <textarea placeholder="描述" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button type="button" onClick={handleDelete} style={{ background: '#ff4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px' }}>删除</button>
            <button type="button" onClick={handleClose}>取消</button>
            <button type="submit">保存</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBookModal;