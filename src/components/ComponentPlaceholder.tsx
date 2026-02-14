import React from 'react';
import { ComponentData } from '../types';
import { SkeletonConfig, createSkeletonComponent } from '../utils/skeletonGenerator';

interface ComponentPlaceholderProps {
    componentName: string;
    style?: React.CSSProperties;
    /** 自定义加载内容 */
    loader?: React.ComponentType<any> | React.ReactElement | string | boolean | ((componentName: string) => React.ReactElement);
    /** 骨架图配置 */
    skeleton?: SkeletonConfig;
    /** 组件数据，用于骨架图生成 */
    componentData?: ComponentData;
}

export const ComponentPlaceholder: React.FC<ComponentPlaceholderProps> = ({ 
    componentName, 
    style,
    loader,
    skeleton,
    componentData
}) => {
    // 如果有自定义加载内容，优先使用
    if (loader) {
        // 如果是布尔值 true，使用默认样式
        if (typeof loader === 'boolean') {
            // 继续执行到默认样式
        }
        // 如果是 React 元素，直接返回
        else if (React.isValidElement(loader)) {
            return loader;
        }
        // 如果是字符串，显示字符串
        else if (typeof loader === 'string') {
            return (
                <div
                    style={{
                        border: '1px dashed #d1d5db',
                        borderRadius: '8px',
                        padding: '16px',
                        backgroundColor: '#f9fafb',
                        color: '#6b7280',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '60px',
                        ...style
                    }}
                >
                    {loader}
                </div>
            );
        }
        // 如果是函数，调用它
        else if (typeof loader === 'function') {
            try {
                // 检查是否是 React 组件构造函数
                const proto = (loader as any).prototype;
                if (proto && (proto instanceof React.Component || proto.isReactComponent)) {
                    // 是 React 组件类，创建元素
                    const Component = loader as React.ComponentType<any>;
                    return <Component componentName={componentName} />;
                } else {
                    // 是普通函数，调用它（类型断言为函数）
                    const func = loader as (componentName: string) => React.ReactElement;
                    return func(componentName);
                }
            } catch (e) {
                // 如果出错，尝试作为组件使用
                const Component = loader as React.ComponentType<any>;
                return <Component componentName={componentName} />;
            }
        }
    }

    // 如果没有 loader，尝试使用骨架图
    if (skeleton || (!loader)) {
        try {
            const skeletonElement = createSkeletonComponent(
                componentName,
                componentData,
                skeleton,
                style
            );
            // 如果骨架图生成成功且不是空元素，使用骨架图
            if (skeletonElement && React.isValidElement(skeletonElement)) {
                return skeletonElement;
            }
        } catch (e) {
            // 如果骨架图生成失败，继续使用默认占位内容
            console.warn('Failed to generate skeleton:', e);
        }
    }

    // 默认占位内容
    return (
        <div
            style={{
                border: '1px dashed #d1d5db',
                borderRadius: '8px',
                padding: '16px',
                backgroundColor: '#f9fafb',
                color: '#6b7280',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60px',
                ...style
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animation: 'spin 1s linear infinite' }}
                >
                    <circle cx="12" cy="12" r="10" opacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" opacity="0.75" />
                </svg>
                <span>正在加载 {componentName} ...</span>
            </div>
            <style>{`
                @keyframes spin {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }
            `}</style>
        </div>
    );
};

