# 计算机科学可视化学习平台 (CS Visualization)

> **基于 AI 生成的交互式学习资源**
> 
> 这是一个旨在帮助计算机专业大学生深入理解重难点知识的可视化学习平台。所有可视化页面均由 AI 辅助生成，并展示对应的提示词，方便学习者掌握与 AI 协作的方法。

## 🌟 项目亮点

*   **全学科覆盖**：包含数据结构、操作系统、数据库、编译原理、人工智能等核心课程。
*   **交互式可视化** (Interactive Visualization)：通过动态网页直观展示算法执行过程、系统调度机制等抽象概念。
*   **AI 提示词透明化** (Prompt Transparency)：每个页面顶部固定展示生成该可视化的 Prompt，供学习参考。
*   **易扩展架构** (Extensibility)：只需添加 HTML 文件并更新 JSON 配置即可上线新内容。
*   **知识点检索** (Search)：内置客户端搜索功能，快速定位知识点。

## 🛠️ 技术栈 (Tech Stack)

*   **框架**: [Next.js 14/15 (App Router)](https://nextjs.org/)
*   **语言**: TypeScript
*   **样式**: Tailwind CSS
*   **图标**: Lucide React
*   **动画**: Framer Motion (可选)
*   **部署**: Vercel (推荐)

## 📂 项目结构

```bash
.
├── public/
│   └── visualizations/       # 存放所有可视化 HTML 文件 (Iframe 源文件)
│       ├── os/               # 操作系统相关
│       │   └── process-scheduling.html
│       ├── data-structure/   # 数据结构相关
│       └── ...
├── src/
│   ├── app/                  # Next.js 页面路由
│   │   ├── page.tsx          # 首页 (科目列表)
│   │   ├── [subjectId]/      # 科目详情页
│   │   └── [subjectId]/[topicId]/ # 知识点可视化页
│   ├── components/           # UI 组件 (SubjectCard, Navbar, Search 等)
│   ├── data/
│   │   └── subjects.json     # 核心配置文件 (科目与知识点数据源)
│   └── lib/                  # 工具函数
└── README.md
```

## 🚀 如何添加新内容 (扩展指南)

本项目设计为易于扩展，只需两步即可添加新的可视化知识点：

### 第一步：准备可视化文件
1.  使用 AI (如 ChatGPT, Claude) 生成一个包含 HTML/CSS/JS 的单文件网页。
2.  将其保存到 `public/visualizations/<科目ID>/` 目录下。
    *   例如：`public/visualizations/os/deadlock.html`

### 第二步：注册知识点
打开 `src/data/subjects.json`，在对应科目的 `topics` 数组中添加配置：

```json
{
  "id": "deadlock",
  "title": "死锁检测算法",
  "file": "/visualizations/os/deadlock.html",  // 对应 public 目录下的路径
  "prompt": "Create a visualization of deadlock detection using wait-for graphs..." // 填入生成该网页的提示词
}
```

保存后刷新页面即可看到新内容！

## 💻 本地运行

1.  **安装依赖**:
    ```bash
    npm install
    ```

2.  **启动开发服务器**:
    ```bash
    npm run dev
    ```

3.  **访问**:
    打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 🤝 贡献

欢迎提交 Pull Request 增加新的学科可视化内容！让我们一起打造最好的计算机科学可视化学习库。

## License

MIT
