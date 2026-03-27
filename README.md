# mourn_xuefeng

一个单页纪念网站原型：以纪念张雪峰为情绪入口，呼吁公众关注健康、睡眠、体检与身体预警信号。

## 本地预览

- 直接双击 `index.html`
- 或在项目目录运行 `py -m http.server 4173` 后访问 `http://localhost:4173`

## 测试

```bash
npm test
```

## 项目结构

- `index.html`：单页结构与静态文案
- `styles/main.css`：页面视觉与响应式样式
- `src/content.js`：文案、资源链接与选项数据
- `src/state.js`：交互状态与分享卡片逻辑
- `src/render.js`：可测试的渲染辅助函数
- `src/main.js`：浏览器事件绑定与页面刷新
- `tests/*.test.js`：状态与渲染层测试
