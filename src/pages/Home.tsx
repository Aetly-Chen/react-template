// src/pages/Home.tsx
import React from 'react';
import { Link } from 'react-router-dom';

 const Home: React.FC = () => (
  <div>
    <h2>首页 (Home)</h2>
    <p>欢迎来到 Wisora 前端！</p>
    <Link to="/about">前往关于页</Link>
  </div>
);
export default Home;