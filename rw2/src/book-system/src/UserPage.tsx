import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, clearCart } from './store/bookSlice';
import { AppDispatch, RootState } from './store';

export default function UserPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { books, cart } = useSelector((s: RootState) => s.books);
  const total = cart.reduce((sum, cur) => sum + cur.price, 0);

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 20px' }}>
      <h1 style={{ textAlign: 'center' }}>图书商城（用户端）</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <h3>全部图书</h3>
        <div>
          <h4>购物车 ({cart.length})</h4>
          <p>总价：¥{total}</p>
          {cart.length > 0 && (
            <button
              onClick={() => {
                alert('购买成功！');
                dispatch(clearCart());
              }}
              style={{ background: '#2196F3', color: 'white', border: 'none', padding: '6px 12px', borderRadius: 6 }}
            >
              结算购买
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {books.map((book) => (
          <div key={book.id} style={{ border: '1px solid #eee', padding: 16, borderRadius: 8 }}>
            <h3>{book.title}</h3>
            <p>价格：¥{book.price}</p>
            <p>分类：{book.category}</p>
            <p style={{ color: '#666' }}>{book.description}</p>
            <button
              style={{ marginTop: 8, background: '#2196F3', color: 'white', border: 'none', padding: '6px 12px', borderRadius: 6 }}
              onClick={() => {
                dispatch(addToCart(book));
                alert('已加入购物车');
              }}
            >
              加入购物车
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 30 }}>
        <h3>已选商品</h3>
        {cart.length === 0 ? (
          <p>购物车为空</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee' }}>
              <span>{item.title} - ¥{item.price}</span>
              <button onClick={() => dispatch(removeFromCart(item.id))}>删除</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}