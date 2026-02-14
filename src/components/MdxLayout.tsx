import React, { useEffect, useMemo } from 'react';
import { githubMarkdownStyles } from '../utils/githubMarkdownStyles';

export interface MdxLayoutProps {
    children: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    /**
     * 是否注入 GitHub Markdown 样式
     * @default true
     */
    useGithubStyles?: boolean;
}

export function MdxLayout({ 
    children, 
    className = '', 
    style = {},
    useGithubStyles = true
}: MdxLayoutProps) {
    useEffect(() => {
        // 如果不需要注入样式，直接返回
        if (!useGithubStyles) return;
        
        // 检查是否在浏览器环境中
        if (typeof document === 'undefined') return;
        
        // 检查是否已经添加过样式
        if (!document.getElementById('github-markdown-css')) {
            const style = document.createElement('style');
            style.id = 'github-markdown-css';
            style.innerHTML = githubMarkdownStyles;
            document.head.appendChild(style);
        }
    }, [useGithubStyles]);

    const containerStyle = useMemo(() => {
        return style;
    }, [style]);

    // 如果启用了 GitHub 样式，自动添加 markdown-body 类名
    const finalClassName = useGithubStyles 
        ? `markdown-body ${className}`.trim()
        : className.trim();

    return (
        <div 
            className={finalClassName}
            style={containerStyle}
        >
            {children}
        </div>
    );
}