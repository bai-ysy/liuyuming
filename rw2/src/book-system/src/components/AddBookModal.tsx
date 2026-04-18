import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeAddModal, addBook } from '../store/bookSlice';
import { AppDispatch, RootState } from '../store';

const AddBookModal = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isAddOpen } = useSelector((state: RootState) => state.books.modal);

  const [form, setForm] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
  });

  const handleClose = () => {
    dispatch(closeAddModal());
    setForm({ title: '', price: '', category: '', description: '' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.price || !form.category) return;

    dispatch(addBook({
      title: form.title,
      price: Number(form.price),
      category: form.category,
      description: form.description,
    }));
    handleClose();
  };

  if (!isAddOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'white', padding: '24px', borderRadius: '8px', width: '400px' }}>
        <h3>新增书籍</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' as 'column', gap: '12px', marginTop: '16px' }}>
          <input placeholder="书名" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input type="number" placeholder="价格" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input placeholder="分类" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
          <textarea placeholder="描述" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button type="button" onClick={handleClose}>取消</button>
            <button type="submit">提交</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookModal;