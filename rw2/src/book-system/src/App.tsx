import { useState } from 'react';
import AdminPage from './AdminPage';
import UserPage from './UserPage';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div>
      <div style={{ textAlign: 'center', margin: '16px 0' }}>
        <button
          onClick={() => setIsAdmin(false)}
          style={{
            padding: '10px 20px',
            marginRight: 10,
            background: isAdmin ? '#eee' : '#2196F3',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          👤 用户商城
        </button>
        <button
          onClick={() => setIsAdmin(true)}
          style={{
            padding: '10px 20px',
            background: isAdmin ? '#2196F3' : '#eee',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          ⚙️ 管理后台
        </button>
      </div>

      {isAdmin ? <AdminPage /> : <UserPage />}
    </div>
  );
}