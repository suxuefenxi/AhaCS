import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  // 启用静态导出
  images: {
    unoptimized: true, // GitHub Pages 不支持 Next.js 的图片优化，需关闭
  },
  // 如果你的 Github 仓库不是 username.github.io，而是 project-name
  // 你可能需要取消下面这行的注释，并填入你的仓库名
  // basePath: '/your-repo-name', 
};

export default nextConfig;
