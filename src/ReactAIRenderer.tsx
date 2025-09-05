import React, { useState, useEffect } from 'react';
import { MDXStreamingParser } from './utils/mdxStreamParse';
import { BuiltInComponents } from './components/BuiltInComponents';
import { ErrorBoundary } from './components/ErrorBoundary';
import { renderMdx, parseComponentRecursively } from './utils/mdxRenderer';
import { fixMDXContent, remarkThinkUpdate } from './utils/contentProcessor';
import { ComponentHandler, ReactAIRendererProps } from './types';
import { isSelfClosingComponent } from './utils/componentUtils';


export default function ReactAIRenderer({
    content,
    scope = {},
    components = {},
    children,
    componentHandlers = []
}: ReactAIRendererProps) {
    content = content || children || '';
    const allComponents = { ...BuiltInComponents, ...components };
    // 修复：确保 components 是一个对象后再使用 Object.entries
    const allComponentHandlers: ComponentHandler[] = [
        ...(components ? Object.entries(components)
            .filter(([name]) => !componentHandlers.some((handler: ComponentHandler) => handler.name === name))
            .map(([name, component]) => {
                const selfClosing = isSelfClosingComponent(component as any);
                return {
                    component,
                    name,
                    selfClosing
                }
            }) : []),
        ...componentHandlers
    ];
    const [component, setComponent] = useState<React.ReactNode | null>(null);
    const parser = new MDXStreamingParser(allComponentHandlers);
    const mdxContent = content || '';

    useEffect(() => {
        const parseMDX = async () => {
            let ThinkComponent: React.ReactElement<any> | null = null;
            let ResultComponent: React.ReactElement<any> | null = null;
            let { thinkContent, resultContent } = remarkThinkUpdate(mdxContent);
            if (thinkContent) {
                ThinkComponent = await renderMdx(thinkContent, scope, allComponents);
            }
            // 处理其他内容
            if (resultContent) {
                resultContent = fixMDXContent(resultContent);
                const parsedData = parser.parse('magic', resultContent);
                const parsedComponents = await Promise.all(
                    parsedData.map(item => parseComponentRecursively(allComponentHandlers, item, scope))
                );

                const finalComponent = [];
                for (let i = 0; i < parsedComponents.length; i++) { // 将分离的结构进行独立渲染，避免单个组件的问题
                    const _result = await renderMdx(parsedComponents[i] as string, scope, allComponents);
                    finalComponent.push(_result);
                }

                ResultComponent = <div>{finalComponent}</div>;
            }
            const MDXComponent = (
                <React.Fragment>
                    {ThinkComponent}
                    {ResultComponent}
                </React.Fragment>
            );
            setComponent(MDXComponent);
        };
        parseMDX();
    }, [content]);

    return (
        <ErrorBoundary content={content}>
            <React.Fragment>
                {component}
            </React.Fragment>
        </ErrorBoundary>
    );
}