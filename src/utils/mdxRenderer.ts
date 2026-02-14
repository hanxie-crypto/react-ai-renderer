import * as runtime from 'react/jsx-runtime'
import * as React from 'react';
import RemarkMath from "remark-math";
import RemarkBreaks from "remark-breaks";
import RemarkRehype from 'remark-rehype';
import RemarkGfm from "remark-gfm";
import { compile, run } from '@mdx-js/mdx';
import RehypeKatex from "rehype-katex";
import RehypeHighlight from "rehype-highlight";
import RehypeRaw from "rehype-raw";
import { ComponentHandler, StructuredRenderItem } from '../types';
import { escapeContentForStream } from './contentProcessor';
import ReactMarkdown from 'react-markdown';
let renderTimer: any = null;

/**
 * 渲染纯文本内容为 React 组件（使用 react-markdown 和与 MDX 相同的插件，但不包装布局）
 * @param textContent 纯文本内容
 * @param scope 作用域
 * @param registeredComponents 注册的组件
 * @returns React 元素
 */
export async function renderText(textContent: string, scope: any, registeredComponents: any): Promise<React.ReactElement<any>> {
    return React.createElement(ReactMarkdown, {
        children: textContent,
        components: registeredComponents,
        remarkPlugins: [
            RemarkMath,  // 移除数组包装
            RemarkGfm,
            RemarkBreaks
        ],
        rehypePlugins: [
            RehypeKatex, // 移除数组包装
            [RehypeHighlight, {
                detect: false,
                ignoreMissing: true,
                plainText: ['mermaid'] // 将mermaid作为纯文本处理，避免被错误高亮
            }]
        ],
        remarkRehypeOptions: {
            allowDangerousHtml: false // 允许处理 HTML 标签
        }
    });
}

/**
 * 为 MDX 内容处理 HTML 标签，但不影响 JSX 组件
 * @param content MDX 内容
 * @returns 处理后的内容
 */
function preprocessMdxContent(content: string): string {
    // 匹配可能被误认为 HTML 标签的模式，如 <数字、<字母但不是真正的组件标签
    // 真正的 React 组件标签应该以大写字母开头，如 <Component>
    // HTML 标签以小写字母开头，如 <div>
    // 需要排除正常的闭合标签 </Component>

    // 直接处理常见的 HTML 标签，转换为 JSX 兼容格式
    let processedContent = content
        // 将 <br> 标签转换为 JSX 格式
        .replace(/<br\s*\/?>/gi, '<br />')
        // 将其他自闭合 HTML 标签转换为 JSX 格式  
        .replace(/<(hr|img|input)([^>]*)(?<!\/)>/gi, '<$1$2 />');

    // 转义非标准格式的内容
    // 支持以下划线开头的组件名（如 _THINK）
    return processedContent.replace(/<(?!\/|[A-Z_][a-zA-Z0-9_]*\b|[a-z][a-zA-Z0-9]*\b)/g, '&lt;');
}

// 辅助函数：格式化props
function formatProps(props: any): string {
    return Object.entries(props)
        .map(([key, value]) => {
            if (typeof value === 'string') {
                const trimmedValue = value.trim();
                const isArrowFunction = trimmedValue.includes('=>');
                const isRegularFunction = trimmedValue.startsWith('function');
                if (isArrowFunction || isRegularFunction) {
                    return `${key}={${value}}`;
                }
                return `${key}="${value}"`;
            }
            try {
                value = JSON.stringify(value);
            } catch (e) {
                console.error('Error stringifying prop value:', e);
            }
            return `${key}={${value}}`;
        })
        .join(' ');
}

export async function renderMdx(mdxContent: string, scope: any, registeredComponents: any): Promise<React.ReactElement<any>> {
    try {
        renderTimer && clearTimeout(renderTimer);
        const componentTagRegex = /<([A-Z][a-zA-Z]*)\b/g;
        const usedComponents = new Set<string>();
        let match: any;
        while ((match = componentTagRegex.exec(mdxContent)) !== null) {
            usedComponents.add(match[1]);
        }
        // const _registeredComponents = new Set(Object.keys(registeredComponents));
        // for (const component of usedComponents) {
        //     if (!_registeredComponents.has(component)) {
        //         throw new Error(`Component ${component} is used but not registered in the components object.`);
        //     }
        // }
        // 预处理 MDX 内容，转义可能被误认为 HTML 标签的内容
        const processedContent = preprocessMdxContent(mdxContent);
        const vf = await compile(processedContent, {
            outputFormat: "function-body",
            remarkPlugins: [
                RemarkMath,  // 移除数组包装
                RemarkGfm,
                RemarkBreaks
            ],
            rehypePlugins: [
                // [RemarkRehype, { allowDangerousHtml: true }], // 允许处理 HTML 标签
                RehypeKatex, // 移除数组包装
                [RehypeHighlight, {
                    detect: false,
                    ignoreMissing: true,
                    plainText: ['mermaid'] // 将mermaid作为纯文本处理，避免被错误高亮
                }]
            ]
        });

        const { default: XComponent } = await run(vf, {
            ...runtime,
            ...scope,
            Fragment: React.Fragment
        });

        return React.createElement(XComponent, { components: registeredComponents, scope: scope });
    } catch (e) {
        return new Promise<React.ReactElement>((resolve) => {
            renderTimer = setTimeout(() => {
                resolve(
                    React.createElement('div', { style: { backgroundColor: 'transparent' } }, mdxContent)
                );

                clearTimeout(renderTimer); // 清理定时器
            }, 2000); // 1秒延迟
        });
    }
}

// 递归解析组件的函数 - 返回结构化对象
export async function parseComponentRecursively(allComponentHandlers: ComponentHandler[], item: any, scope: any): Promise<StructuredRenderItem> {
    if (item.type === 'text') {
        return {
            type: 'text',
            value: item.value
        };
    }
    if (item.type === 'component') {
        const isComplete = item.isComplete === true;
        const componentHandler = allComponentHandlers.find(c => c.name === item.value);
        
        if (componentHandler?.onRenderStart) {
            componentHandler.onRenderStart(item, scope);
        }

        const props = { ...item.props };
        let propsString = formatProps(props);
        propsString += ` scope={props.scope}`;
        // 处理子组件
        let childrenContent = '';
        if (item.children && Array.isArray(item.children)) {
            const parsedChildren = await Promise.all(
                item.children.map((child: any) => parseComponentRecursively(allComponentHandlers, child, scope))
            );
            item.children.map((item: any, index: number) => {
                if (item.type === 'text') {
                    childrenContent += escapeContentForStream(parsedChildren[index].value) // encodeURIComponent(parsedChildren[index]);
                } else {
                    childrenContent += parsedChildren[index].value;
                }
            });
        }
        // 构建组件字符串
        const componentString = componentHandler?.selfClosing
            ? `<${item.value} ${propsString} />`
            : [
                `<${item.value} ${propsString}>`,
                childrenContent,
                `</${item.value}>`
            ].join('\n');

        // 调用组件的渲染钩子
   
        if (isComplete) {
            if (componentHandler?.onRenderFinished) {
                componentHandler.onRenderFinished(item, scope);
            } 
        } else {
            if (componentHandler?.onRenderProcess) {
                componentHandler.onRenderProcess(item, scope);
            } else if (componentHandler?.onRender) {
                componentHandler.onRender(item, scope);
            }
        }

        return {
            type: 'component',
            value: componentString
        };
    }

    return {
        type: 'text',
        value: ''
    };
}