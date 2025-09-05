// 这是一个简单的 Node.js 脚本，用于演示如何使用 react-ai-renderer
// 注意：这个脚本主要用于演示 API 使用，不会产生可视化的输出

import ReactAIRenderer from '../dist/index.es.js';

// 基础 Markdown 内容示例
const basicContent = `
# React AI Renderer 示例

这是一个展示 React AI Renderer 功能的示例。

## 文本样式

支持 **粗体**、*斜体* 和 ~~删除线~~ 文本。

## 代码示例

\`\`\`javascript
function helloWorld() {
  console.log('Hello, World!');
  return true;
}
\`\`\`

## 链接示例

访问 [GitHub](https://github.com) 获取更多信息。
`;

console.log('React AI Renderer Example');
console.log('========================');

console.log('Basic Markdown content:');
console.log(basicContent);
console.log('\nNote: ReactAIRenderer is a React component that requires a browser environment to render properly.');
console.log('In a Node.js environment, it cannot fully render to HTML.');

console.log('\nTo see the full example in action, run: npm run example');

// 展示如何在代码中使用 ReactAIRenderer 组件
console.log('\nUsage example:');
console.log('==============');
console.log(`
import React from 'react';
import ReactAIRenderer from 'react-ai-renderer';

function App() {
  return (
    <div>
      <h1>My App</h1>
      <ReactAIRenderer>
        {content}
      </ReactAIRenderer>
    </div>
  );
}
`);