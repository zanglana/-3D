# 沉浸式 3D 品牌展示

本项目是一个单页沉浸式 3D 展示（React + @react-three/fiber + @react-three/drei），UI 使用 Tailwind，UI 动画用 Framer Motion，滚动联动与数值动画用 GSAP。

快速开始（本地）：
1. 克隆或把文件放到目录后，运行：
   npm install
   npm run dev

2. 打开浏览器： http://localhost:5173

部署（推荐 Vercel）：
1. 将项目 push 到 GitHub 仓库。
2. 登录 https://vercel.com -> Import Project -> 选择该仓库 -> Deploy。
   Vercel 会自动安装依赖并完成部署，部署完成后你会得到一个可分享的 URL。

懒人命令（你在本地有 `gh` 和 `vercel` CLI，可用以下示例快速创建仓库并部署）：
```bash
# 在当前目录初始化 git 并创建 GitHub 仓库（交互式）
git init
gh repo create my-immersive-showcase --public --source=. --remote=origin

# 推到 GitHub
git add .
git commit -m "Initial commit"
git push -u origin main

# 使用 Vercel CLI 部署（需要提前登录 vercel）
vercel --prod
```

注意事项：
- 移动端粒子数减少，OrbitControls 禁用旋转以提升触摸体验。
- 若需要把 3D 部分替换为 glTF 模型，只需在 `src/components/Product3D.jsx` 中使用 `useGLTF` 来加载模型并放置在场景中。
