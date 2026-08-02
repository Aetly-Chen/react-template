// src/components/Layout.tsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export const Layout: React.FC = () => {
  return (
    <div>
      {/* 公共导航栏 */}
      <nav >
        <Link to="/">首页</Link>
        <Link to="/about">关于</Link>
      </nav>

      {/* 页面内容注入点 */}
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
};