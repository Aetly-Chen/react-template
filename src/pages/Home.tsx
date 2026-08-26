// src/pages/Home.tsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { testToken } from "@/request/api";

const Home: React.FC = () => (
  useEffect(() => {
    testToken();
  }, []),
  (
    <div>
      <h2 className="text-2xl font-bold mb-4">首页 (Home)</h2>
      <p>欢迎来到 Wisora 前端！</p>
      <Link to="/about">前往关于页</Link>
      <Button>默认按钮</Button>
      <Button variant="outline">描边按钮</Button>
      <Button variant="secondary">次要按钮</Button>
      <Button variant="destructive">危险按钮</Button>
      <Button size="sm">小按钮</Button>
      <Button size="lg">大按钮</Button>
    </div>
  )
);
export default Home;
