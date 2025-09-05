import React, { useEffect } from 'react';
import { githubMarkdownStyles } from '../utils/githubMarkdownStyles';

export function MdxLayout({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // 检查是否已经添加过样式
        if (!document.getElementById('github-markdown-css')) {
            const style = document.createElement('style');
            style.id = 'github-markdown-css';
            style.innerHTML = githubMarkdownStyles;
            document.head.appendChild(style);
        }
    }, []);

    return <div className="markdown-body">{children}</div>;
}