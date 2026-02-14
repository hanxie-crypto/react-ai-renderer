import React from 'react';
import { ComponentData } from '../types';

/**
 * 骨架图配置接口
 */
export interface SkeletonConfig {
    /** 自定义骨架图组件 */
    component?: React.ComponentType<SkeletonProps>;
    /** 自定义骨架图元素 */
    element?: React.ReactElement;
    /** 自定义骨架图生成函数 */
    generator?: (props: SkeletonProps) => React.ReactElement;
    /** 是否启用自动生成 */
    autoGenerate?: boolean;
}

/**
 * 骨架图组件的属性
 */
export interface SkeletonProps {
    componentName: string;
    componentData?: ComponentData;
    props?: Record<string, any>;
    style?: React.CSSProperties;
}

/**
 * 根据组件名称和常见模式生成骨架图
 */
export function generateSkeletonByComponentName(
    componentName: string,
    props?: Record<string, any>,
    style?: React.CSSProperties
): React.ReactElement {
    const baseStyle: React.CSSProperties = {
        borderRadius: '8px',
        backgroundColor: '#f3f4f6',
        ...style
    };

    // 根据组件名称模式匹配生成不同的骨架图
    const name = componentName.toLowerCase();

    // 图表类组件
    if (name.includes('chart') || name.includes('graph') || name.includes('plot')) {
        return (
            <div
                style={{
                    ...baseStyle,
                    padding: '24px',
                    minHeight: props?.height ? `${props.height}px` : '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ width: '120px', height: '20px', backgroundColor: '#e5e7eb', borderRadius: '4px' }} />
                    <div style={{ width: '80px', height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px' }} />
                </div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '8px', height: '200px' }}>
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div
                            key={i}
                            style={{
                                flex: 1,
                                height: `${Math.random() * 60 + 40}%`,
                                backgroundColor: '#d1d5db',
                                borderRadius: '4px 4px 0 0',
                                animation: 'pulse 1.5s ease-in-out infinite',
                                animationDelay: `${i * 0.1}s`
                            }}
                        />
                    ))}
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div style={{ width: '12px', height: '12px', backgroundColor: '#d1d5db', borderRadius: '2px' }} />
                            <div style={{ width: '60px', height: '12px', backgroundColor: '#e5e7eb', borderRadius: '2px' }} />
                        </div>
                    ))}
                </div>
                <style>{`
                    @keyframes pulse {
                        0%, 100% { opacity: 1; }
                        50% { opacity: 0.5; }
                    }
                `}</style>
            </div>
        );
    }

    // 表格类组件
    if (name.includes('table') || name.includes('grid')) {
        const rowCount = props?.rows || 5;
        const colCount = props?.columns || 4;
        return (
            <div style={{ ...baseStyle, padding: '16px', overflow: 'hidden' }}>
                <div style={{ marginBottom: '12px' }}>
                    <div style={{ width: '150px', height: '20px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '8px' }} />
                    <div style={{ width: '200px', height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px' }} />
                </div>
                <div style={{ border: '1px solid #e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                    {/* 表头 */}
                    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${colCount}, 1fr)`, backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                        {Array.from({ length: colCount }).map((_, i) => (
                            <div key={i} style={{ padding: '12px', borderRight: i < colCount - 1 ? '1px solid #e5e7eb' : 'none' }}>
                                <div style={{ width: '80%', height: '16px', backgroundColor: '#d1d5db', borderRadius: '2px' }} />
                            </div>
                        ))}
                    </div>
                    {/* 表体 */}
                    {Array.from({ length: rowCount }).map((_, rowIndex) => (
                        <div
                            key={rowIndex}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: `repeat(${colCount}, 1fr)`,
                                borderBottom: rowIndex < rowCount - 1 ? '1px solid #e5e7eb' : 'none'
                            }}
                        >
                            {Array.from({ length: colCount }).map((_, colIndex) => (
                                <div key={colIndex} style={{ padding: '12px', borderRight: colIndex < colCount - 1 ? '1px solid #e5e7eb' : 'none' }}>
                                    <div style={{ width: `${Math.random() * 40 + 60}%`, height: '14px', backgroundColor: '#e5e7eb', borderRadius: '2px' }} />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // 卡片类组件
    if (name.includes('card')) {
        return (
            <div style={{ ...baseStyle, padding: '20px', minHeight: '200px' }}>
                <div style={{ width: '60%', height: '24px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '16px' }} />
                <div style={{ width: '100%', height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '8px' }} />
                <div style={{ width: '90%', height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '8px' }} />
                <div style={{ width: '70%', height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '16px' }} />
                <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                    <div style={{ width: '80px', height: '32px', backgroundColor: '#d1d5db', borderRadius: '4px' }} />
                    <div style={{ width: '80px', height: '32px', backgroundColor: '#d1d5db', borderRadius: '4px' }} />
                </div>
            </div>
        );
    }

    // 列表类组件
    if (name.includes('list') || name.includes('todo')) {
        const itemCount = props?.items?.length || props?.count || 3;
        return (
            <div style={{ ...baseStyle, padding: '16px' }}>
                {Array.from({ length: itemCount }).map((_, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: i < itemCount - 1 ? '12px' : '0', paddingBottom: i < itemCount - 1 ? '12px' : '0', borderBottom: i < itemCount - 1 ? '1px solid #e5e7eb' : 'none' }}>
                        <div style={{ width: '20px', height: '20px', backgroundColor: '#d1d5db', borderRadius: '4px', flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                            <div style={{ width: `${Math.random() * 30 + 60}%`, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '6px' }} />
                            <div style={{ width: `${Math.random() * 40 + 40}%`, height: '14px', backgroundColor: '#e5e7eb', borderRadius: '4px' }} />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // 表单类组件
    if (name.includes('form') || name.includes('input') || name.includes('select')) {
        const fieldCount = props?.fields?.length || 3;
        return (
            <div style={{ ...baseStyle, padding: '20px' }}>
                {Array.from({ length: fieldCount }).map((_, i) => (
                    <div key={i} style={{ marginBottom: i < fieldCount - 1 ? '20px' : '0' }}>
                        <div style={{ width: '100px', height: '14px', backgroundColor: '#e5e7eb', borderRadius: '2px', marginBottom: '8px' }} />
                        <div style={{ width: '100%', height: '40px', backgroundColor: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: '4px' }} />
                    </div>
                ))}
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                    <div style={{ width: '100px', height: '36px', backgroundColor: '#d1d5db', borderRadius: '4px' }} />
                    <div style={{ width: '100px', height: '36px', backgroundColor: '#e5e7eb', borderRadius: '4px' }} />
                </div>
            </div>
        );
    }

    // 图片/媒体类组件
    if (name.includes('image') || name.includes('img') || name.includes('video') || name.includes('media')) {
        return (
            <div style={{ ...baseStyle, padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: props?.height ? `${props.height}px` : '200px' }}>
                <div style={{ width: '100%', height: '100%', backgroundColor: '#e5e7eb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '48px', height: '48px', backgroundColor: '#d1d5db', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: '24px', height: '24px', backgroundColor: '#9ca3af', borderRadius: '4px' }} />
                    </div>
                </div>
            </div>
        );
    }

    // 默认骨架图
    return (
        <div
            style={{
                ...baseStyle,
                padding: '24px',
                minHeight: '120px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <div style={{ width: '100%', maxWidth: '400px' }}>
                <div style={{ width: '60%', height: '20px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '12px' }} />
                <div style={{ width: '100%', height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '8px' }} />
                <div style={{ width: '90%', height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px', marginBottom: '8px' }} />
                <div style={{ width: '75%', height: '16px', backgroundColor: '#e5e7eb', borderRadius: '4px' }} />
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <div style={{ width: '60px', height: '32px', backgroundColor: '#d1d5db', borderRadius: '4px' }} />
                <div style={{ width: '60px', height: '32px', backgroundColor: '#d1d5db', borderRadius: '4px' }} />
            </div>
        </div>
    );
}

/**
 * 创建骨架图组件
 */
export function createSkeletonComponent(
    componentName: string,
    componentData?: ComponentData,
    skeletonConfig?: SkeletonConfig,
    style?: React.CSSProperties
): React.ReactElement {
    // 如果提供了自定义骨架图组件
    if (skeletonConfig?.component) {
        const SkeletonComponent = skeletonConfig.component;
        return <SkeletonComponent componentName={componentName} componentData={componentData} props={componentData?.props} style={style} />;
    }

    // 如果提供了自定义骨架图元素
    if (skeletonConfig?.element) {
        return skeletonConfig.element;
    }

    // 如果提供了自定义生成函数
    if (skeletonConfig?.generator) {
        return skeletonConfig.generator({
            componentName,
            componentData,
            props: componentData?.props,
            style
        });
    }

    // 如果启用了自动生成，或者没有提供任何配置
    if (skeletonConfig?.autoGenerate !== false) {
        return generateSkeletonByComponentName(componentName, componentData?.props, style);
    }

    // 默认返回空
    return <React.Fragment />;
}




