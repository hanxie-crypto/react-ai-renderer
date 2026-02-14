import React, { useState, useEffect, useRef } from 'react';
import { MDXStreamingParser, ComponentData } from './utils/mdxStreamParse';
import { BuiltInComponents } from './components/BuiltInComponents';
import { ErrorBoundary } from './components/ErrorBoundary';
import { renderMdx, parseComponentRecursively, renderText } from './utils/mdxRenderer';
import { fixMDXContent, remarkThinkUpdate, protectSpecialSyntax } from './utils/contentProcessor';
import { ComponentHandler, ReactAIRendererProps, ComponentValue, EnhancedComponentConfig } from './types';
import { isSelfClosingComponent } from './utils/componentUtils';
import { MdxLayout } from './components/MdxLayout';
import { ComponentPlaceholder } from './components/ComponentPlaceholder';
import { FallbackView } from './components/FallbackView';

/**
 * 判断是否是增强模式的组件配置
 */
function isEnhancedComponentConfig(value: ComponentValue): value is EnhancedComponentConfig {
    return typeof value === 'object' && value !== null && 'value' in value && typeof (value as any).value !== 'undefined';
}

/**
 * 从组件值中提取实际的组件
 */
function extractComponent(value: ComponentValue): React.ComponentType<any> {
    return isEnhancedComponentConfig(value) ? value.value : value;
}

/**
 * 将 components 转换为 ComponentHandler 数组
 */
function convertComponentsToHandlers(
    components: Record<string, ComponentValue>,
    componentHandlers: ComponentHandler[]
): ComponentHandler[] {
    return Object.entries(components)
        .filter(([name]) => !componentHandlers.some((handler: ComponentHandler) => handler.name === name))
        .map(([name, componentValue]) => {
            if (isEnhancedComponentConfig(componentValue)) {
                const config = componentValue;
                return {
                    component: config.value,
                    name,
                    selfClosing: config.selfClosing !== undefined 
                        ? config.selfClosing 
                        : isSelfClosingComponent(config.value),
                    onRenderStart: config.onRenderStart,
                    onRenderProcess: config.onRenderProcess,
                    onRenderFinished: config.onRenderFinished,
                    loader: config.loader,
                    label: config.label
                };
            } else {
                // 普通模式：直接使用组件
                return {
                    component: componentValue,
                    name,
                    selfClosing: isSelfClosingComponent(componentValue)
                };
            }
        });
}

export default function ReactAIRenderer({
    content,
    scope = {},
    components = {},
    children,
    componentHandlers = [],
    useGithubStyles,
    mdxLayoutClassName,
    mdxLayoutStyle
}: ReactAIRendererProps) {
    // 检查是否在浏览器环境中
    const isBrowser = typeof window !== 'undefined';
    // 在服务端直接返回空内容，避免使用 hooks
    if (!isBrowser) {
        return <React.Fragment>{null}</React.Fragment>;
    }

    content = content || children || '';
    // 构建 allComponents：从增强配置中提取实际的组件
    const normalizedComponents = components 
        ? Object.fromEntries(
            Object.entries(components).map(([name, value]) => [name, extractComponent(value)])
          )
        : {};
    const allComponents = { ...BuiltInComponents, ...normalizedComponents };
    // 构建 allComponentHandlers：支持增强模式
    const allComponentHandlers: ComponentHandler[] = [
        ...(components ? convertComponentsToHandlers(components, componentHandlers) : []),
        ...componentHandlers
    ];

    const [component, setComponent] = useState<React.ReactNode | null>(null);
    // 用于跟踪 FallbackView 的错误状态
    const fallbackErrorRef = useRef<{ hasError: boolean; error?: Error }>({ hasError: false });
    // 用于缓存已完成的组件，避免重复渲染
    const completedComponentsCacheRef = useRef<Map<string, React.ReactNode>>(new Map());
    const parser = new MDXStreamingParser(allComponentHandlers);
    const mdxContent = content || '';

    // FallbackView 错误状态变化时的回调
    const handleFallbackErrorChange = (hasError: boolean, error?: Error) => {
        fallbackErrorRef.current = { hasError, error };
    };

    useEffect(() => {
        const parseMDX = async () => {
            let ThinkComponent: React.ReactElement<any> | null = null;
            let ResultComponent: React.ReactElement<any> | null = null;
            // 在最早的阶段统一保护特殊语法（数学公式等）
            const protectedContent = protectSpecialSyntax(mdxContent);

            let { thinkContent, resultContent } = remarkThinkUpdate(protectedContent);
            if (thinkContent) {
                ThinkComponent = await renderMdx(thinkContent, scope, allComponents);
            }
            // 处理其他内容
            let parsedData: ComponentData[] = []; // 提取到外部作用域，以便在错误处理时使用
            if (resultContent) {
                resultContent = fixMDXContent(resultContent);
                parsedData = parser.parse('magic', resultContent);
                console.log('parsedData', parsedData);
                const parsedComponents = await Promise.all(
                    parsedData.map(item => parseComponentRecursively(allComponentHandlers, item, scope))
                );
                // 清理无效的缓存（如果组件数量减少）
                const currentComponentCount = parsedData.length;
                const cacheKeys = Array.from(completedComponentsCacheRef.current.keys());
                for (const key of cacheKeys) {
                    // 提取索引，格式：mdx-component-${componentName}-${i}
                    const indexMatch = key.match(/-(\d+)$/);
                    if (indexMatch) {
                        const index = parseInt(indexMatch[1], 10);
                        if (index >= currentComponentCount) {
                            // 如果索引超出当前组件数量，删除缓存
                            completedComponentsCacheRef.current.delete(key);
                        }
                    }
                }

                const finalComponent = [];
                const fallbackComponent = [];
                for (let i = 0; i < parsedComponents.length; i++) { // 将分离的结构进行独立渲染，避免单个组件的问题
                    const item = parsedComponents[i];
                    const currentParsedItem = parsedData[i];
                    let _result;
                    let placeholderForFallback: React.ReactNode = null;
                    if (item.type === 'text') {
                        _result = await renderText(item.value, scope, allComponents);
                        finalComponent.push(_result);
                    } else {
                        const componentNameMatch = item.value.match(/<([A-Z][A-Za-z0-9]*)/);
                        if (componentNameMatch) {
                            const componentName = componentNameMatch[1];
                            const componentHandler = allComponentHandlers.find(c => c.name === componentName);
                            let displayName = componentName;
                            if (componentHandler?.label) {
                                displayName = componentHandler?.label;
                            }
                            placeholderForFallback = React.createElement(ComponentPlaceholder, {
                                componentName: displayName,
                                loader: componentHandler?.loader,
                                key: `fallback-loader-${componentName}`
                            });
                           
                            // 如果组件已完成，检查缓存
                            if (currentParsedItem.isComplete === true || (!componentHandler?.loader)) {
                                const cacheKey = `mdx-component-${componentName}-${i}`;
                                // 检查缓存中是否存在
                                if (completedComponentsCacheRef.current.has(cacheKey)) {
                                    // 使用缓存的组件
                                    _result = completedComponentsCacheRef.current.get(cacheKey);
                                } else {
                                    // 缓存不存在，调用 renderMdx 并存入缓存
                                    _result = await renderMdx(item.value, scope, allComponents);
                                    // 为组件设置 key，确保 React 能正确识别
                                    if (React.isValidElement(_result)) {
                                        _result = React.cloneElement(_result, { key: cacheKey });
                                    } else {
                                        _result = React.createElement(React.Fragment, { key: cacheKey }, _result);
                                    }
                                    // 存入缓存
                                    completedComponentsCacheRef.current.set(cacheKey, _result);
                                }
                                finalComponent.push(_result);
                                // await new Promise(resolve => setTimeout(resolve, 500));
                            } else {
                                // 组件未完成，正常渲染
                                _result = await renderMdx(item.value, scope, allComponents);
                                finalComponent.push(placeholderForFallback);
                            }
                        } else {
                            // 没有匹配到组件名，正常渲染
                            _result = await renderMdx(item.value, scope, allComponents);
                            finalComponent.push(_result);
                        }

                    }

                    // fallbackComponent 应该是 finalComponent 的前 i 个元素 + 当前 item 的 loader
                    fallbackComponent.length = 0;
                    fallbackComponent.push(...finalComponent.slice(0, i));
                    if (placeholderForFallback) {
                        fallbackComponent.push(placeholderForFallback);
                    }
                }
                ResultComponent = (
                    <MdxLayout
                        useGithubStyles={useGithubStyles}
                        className={mdxLayoutClassName}
                        style={mdxLayoutStyle}
                    >
                        <FallbackView
                            fallback={fallbackComponent}
                            onErrorChange={handleFallbackErrorChange}
                        >
                            {finalComponent}
                        </FallbackView>
                    </MdxLayout>
                );
            }
            const MDXComponent = (
                <React.Fragment>
                    {ThinkComponent}
                    {ResultComponent}
                </React.Fragment>
            );
            if (!fallbackErrorRef.current.hasError) {
                setComponent(MDXComponent);
            } else {
                const parsedDataLength = parsedData.length;
                if (parsedDataLength > 0) {
                    const lastItem = parsedData[parsedDataLength - 1];
                    // 如果最后一个组件是完整的，强制更新
                    if (lastItem.isComplete === true) {
                        setComponent(MDXComponent);
                    } else if (lastItem.type === 'text') {
                        setComponent(MDXComponent);
                    }
                }
            }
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