import React from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";

export const Layout: React.FC = () => {
  return (
    <div>
      {/* 公共导航栏 */}

      {/* <nav >
        <Link to="/">首页</Link>
        <Link to="/about">关于</Link>
      </nav> */}
      <Header />

      {/* 页面内容注入点 */}
      <main>
        <Outlet />
      </main>
    </div>
  );
};
