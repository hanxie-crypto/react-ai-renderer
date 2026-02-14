import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vs, vscDarkPlus } from "react-syntax-highlighter/dist/cjs/styles/prism";
// 移除直接导入，改为动态导入
// import MermaidRenderer from './MermaidRenderer';
// 由于我们不能依赖第三方库，这里创建一个简化的代码高亮组件
// 在实际使用中，用户可以替换为他们喜欢的高亮库

type CodeHighlightProps = {
  textContent: string;
  language: string;
  darkMode?: boolean;
};
const themes = {
  dark: vscDarkPlus,
  light: vs,
};
const CodeHighlight: React.FC<CodeHighlightProps> = ({
  textContent,
  language = "txt",
  darkMode
}) => {
  const [showCopy, setShowCopy] = useState(false);

  const copyToClipboard = async (text: string) => {
    // 检查是否在浏览器环境中
    if (typeof document === 'undefined' || typeof navigator === 'undefined') {
      return;
    }
    
    try {
      await navigator.clipboard.writeText(text);
      // 简单的复制成功提示
      alert('代码已复制到剪贴板');
    } catch (err) {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        alert('代码已复制到剪贴板');
      } catch (error) {
        console.error("Fallback copy failed", error);
      }
      document.body.removeChild(textarea);
    }
  };

  // 标准化语言名称，增强对 mermaid 语言的识别
  let normalizedLanguage = language.toLowerCase();
  // 检查是否为 mermaid 语言的变体
  if (normalizedLanguage.includes('mermaid')) {
    normalizedLanguage = "mermaid";
  }

  if (language === "mermaid") {
    // 动态导入 MermaidRenderer 组件
    const MermaidRenderer = React.lazy(() => 
      import('./MermaidRenderer').catch(() => ({
        default: () => <div></div>
      }))
    );
    
    return (
      <React.Suspense fallback={<div></div>}>
        {/* @ts-ignore */}
        <MermaidRenderer chart={String(textContent)} key={Date.now()} />
      </React.Suspense>
    );
  }

 

  return (
    <div style={{ position: "relative" }}>
      <button
        style={{
          position: "absolute",
          right: "10px",
          top: "5px",
          zIndex: 1,
          background: darkMode ? "#555" : "#333",
          color: "#fff",
          border: "none",
          padding: "4px 8px",
          fontSize: "12px",
          cursor: "pointer",
          borderRadius: "4px",
        }}
        onClick={(e) => {
          e.preventDefault();
          copyToClipboard(String(textContent));
        }}
        onMouseEnter={() => setShowCopy(true)}
        onMouseLeave={() => setShowCopy(false)}
      >
        {showCopy ? "点击复制" : "复制"}
      </button>
      <SyntaxHighlighter style={themes.dark} language={language} PreTag="div">
        {String(textContent).replace(/\n$/, "")}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeHighlight;