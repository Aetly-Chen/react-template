// src/router/index.tsx
import React, { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/Layout';

// 1. 使用 lazy 动态导入页面组件
const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const NotFound = lazy(() => import('../pages/NotFound'));

// 2. 封装一个加载等待的高阶函数/组件组件
const lazyLoad = (Component: React.LazyExoticComponent<React.FC>) => (
  <Suspense fallback={<div style={{ padding: '20px' }}>页面加载中...</div>}>
    <Component />
  </Suspense>
);

// 3. 配置路由表
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: lazyLoad(Home),
      },
      {
        path: 'about',
        element: lazyLoad(About),
      },
      {
        path: '*',
        element: lazyLoad(NotFound),
      },
    ],
  },
]);