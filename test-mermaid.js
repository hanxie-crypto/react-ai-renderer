// 测试 mermaid 可选依赖功能
import React from 'react';
import { createRoot } from 'react-dom/client';
import ReactAIRenderer from './src/ReactAIRenderer';

// 测试内容包含 mermaid 图表
const testContent = `
# 测试 Mermaid 图表

这是一个测试 mermaid 图表渲染的示例：

\`\`\`mermaid
graph TD
  A[开始] --> B[处理]
  B --> C[结束]
\`\`\`

如果没有安装 mermaid，应该显示友好的提示信息而不是报错。
`;

// 创建测试容器
const container = document.createElement('div');
document.body.appendChild(container);

// 渲染测试内容
const root = createRoot(container);
root.render(React.createElement(ReactAIRenderer, null, testContent));

console.log('测试渲染完成');