import * as runtime from 'react/jsx-runtime'
import * as React from 'react';
import RemarkMath from "remark-math";
import RemarkBreaks from "remark-breaks";
import RemarkGfm from "remark-gfm";
import { compile, run } from '@mdx-js/mdx';
import RehypeKatex from "rehype-katex";
import RehypeHighlight from "rehype-highlight";
import { MdxLayout } from '../components/MdxLayout';
import { ComponentHandler } from '../types';
import { generateRandomName, escapeContentForStream } from './contentProcessor';

let renderTimer: any = null;

// 辅助函数：格式化props
function formatProps(props: any): string {
    return Object.entries(props)
        .map(([key, value]) => {
            if (typeof value === 'string') {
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
        const vf = await compile(mdxContent, {
            outputFormat: "function-body",
            remarkPlugins: [
                [RemarkMath, { strict: true }],
                RemarkGfm,
                RemarkBreaks
            ],
            rehypePlugins: [
                [RehypeKatex],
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
            Fragment: MdxLayout
        });

        return React.createElement(XComponent, { components: registeredComponents, scope: scope });
    } catch (e) {
        return new Promise<React.ReactElement>((resolve) => {
            renderTimer = setTimeout(() => {
                resolve(
                    React.createElement('div', { style: {  backgroundColor: 'transparent' } }, mdxContent)
                );

                clearTimeout(renderTimer); // 清理定时器
            }, 2000); // 1秒延迟
        });
    }
}

// 递归解析组件的函数
export async function parseComponentRecursively(allComponentHandlers: ComponentHandler[], item: any, scope: any): Promise<React.ReactNode> {
    if (item.type === 'text') {
        return item.value;
    }
    if (item.type === 'component') {
        const componentHandler = allComponentHandlers.find(c => c.name === item.value);
        // 如果组件未注册，则将其作为普通文本处理
        if (!componentHandler) {
            // 构建组件的文本表示
            let componentString = `<${item.value}`;
            if (item.props) {
                componentString += ' ' + Object.entries(item.props)
                    .map(([key, value]) => {
                        if (typeof value === 'string') {
                            return `${key}="${value}"`;
                        }
                        try {
                            return `${key}={${JSON.stringify(value)}}`;
                        } catch (e) {
                            return `${key}="[object Object]"`;
                        }
                    })
                    .join(' ');
            }

            if (item.selfClosing) {
                componentString += ' />';
            } else {
                componentString += '>';
                // 处理子组件
                if (item.children && Array.isArray(item.children)) {
                    const parsedChildren = await Promise.all(
                        item.children.map((child: any) => parseComponentRecursively(allComponentHandlers, child, scope))
                    );
                    componentString += parsedChildren.join('');
                }
                componentString += `</${item.value}>`;
            }

            return componentString;
        }

        const props = { ...item.props, key: generateRandomName() };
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
                    childrenContent += escapeContentForStream(parsedChildren[index]) // encodeURIComponent(parsedChildren[index]);
                } else {
                    childrenContent += parsedChildren[index];
                }
            });
        }
        // 调用组件的渲染钩子
        if (componentHandler.onRender) {
            componentHandler.onRender(item, scope);
        }

        // 构建组件字符串
        const componentString = componentHandler.selfClosing
            ? `<${item.value} ${propsString} />`
            : `\t\n<${item.value} ${propsString}>\n${childrenContent}\n</${item.value}>\t\n`;

        return componentString;
    }

    return null;
}