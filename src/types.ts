import React from 'react';

export interface ComponentData {
    type: "text" | "component";
    value: string;
    props?: Record<string, any>;
    children?: ComponentData[] | string;
    selfClosing?: boolean;
}

export interface BaseComponentHandler {
    name: string;
    component: React.ComponentType<any>;
}

export interface ComponentHandler extends BaseComponentHandler {
    selfClosing: boolean;
    onRender?: (item: ComponentData, scope: any) => void;
}

export interface ParserState {
    position: number;
    stack: ComponentData[];
    buffer: string;
}

export interface ParseResult {
    props: Record<string, any>;
    endIndex: number;
    selfClosing?: boolean;
}

export interface ReactMarkdownProps {
    children: string;
    components?: Record<string, React.ComponentType<any>>;
    componentHandlers?: ComponentHandler[];
    remarkPlugins?: any[];
    rehypePlugins?: any[];
    scope?: any;
    [key: string]: any;
}

// 为 ReactAIRenderer 组件定义更具体的属性类型
export interface ReactAIRendererProps {
    /** 要渲染的 Markdown/MDX 内容 */
    content?: string;
    /** 作用域对象，用于传递变量和函数给组件 */
    scope?: Record<string, any>;
    /** 自定义组件映射 */
    components?: Record<string, React.ComponentType<any>>;
    /** 子元素，作为 content 的替代方案 */
    children?: string;
    /** 组件处理器数组 */
    componentHandlers?: ComponentHandler[];
    /** 其他传递给组件的属性 */
    [key: string]: any;
}