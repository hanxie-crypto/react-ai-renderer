import { useEffect, useRef, useState, useCallback, useMemo } from 'react';

// 使用动态导入和错误处理来支持可选的 mermaid 依赖
let mermaidPromise: Promise<any> | null = null;

const getMermaid = () => {
  if (mermaidPromise) {
    return mermaidPromise;
  }
  
  mermaidPromise = import('mermaid')
    .then((module) => module.default || module)
    .catch((error) => {
      console.warn('Mermaid is not available. Install it to enable chart rendering.');
      return null;
    });
    
  return mermaidPromise;
};

// 全局缓存
const globalSvgCache = new Map<string, string>()

export default function MermaidRenderer({ chart, index }: { chart: string, index: number }) {
    const ref = useRef<HTMLDivElement>(null)
    const [ready, setReady] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [mermaidAvailable, setMermaidAvailable] = useState<boolean | null>(null)

    const chartId = useMemo(() =>
        `mermaid-${index}-${Math.random().toString(36).substr(2, 9)}`,
        [index]
    )

    const renderChart = useCallback(async () => {
        if (!chart || !ref.current) return

        try {
            const mermaid = await getMermaid();
            
            // 如果 mermaid 不可用，显示友好的提示信息
            if (!mermaid) {
                setMermaidAvailable(false);
                return;
            }
            
            setMermaidAvailable(true);

            // 检查全局缓存
            const cachedSvg = globalSvgCache.get(chart)
            if (cachedSvg) {
                ref.current.innerHTML = cachedSvg
                return
            }

            // @ts-ignore
            if (!mermaid.initialized) {
                // 设置全局错误处理函数
                mermaid.parseError = function (err: any) {
                    console.warn('Mermaid parse error:', err.message);
                };

                await mermaid.initialize({
                    startOnLoad: false,
                    theme: 'default',
                    securityLevel: 'loose',
                    themeVariables: {
                        primaryColor: '#2196f3',
                    },
                    logLevel: 1, // 减少日志输出
                })
            }

            try {
                // 先验证语法
                const isValid = await mermaid.parse(chart.trim(), { suppressErrors: true });

                if (!isValid) {
                    throw new Error('Invalid mermaid syntax');
                }

                // 语法正确，进行渲染
                const { svg } = await mermaid.render(chartId, chart.trim())

                if (ref.current) {
                    ref.current.innerHTML = svg
                    // 更新全局缓存
                    globalSvgCache.set(chart, svg)
                }

                setError(null)
            } catch (renderError) {
                // 忽略渲染错误，设置错误状态但不抛出异常
                setError(renderError instanceof Error ? renderError.message : 'Failed to render chart')
                // 清空容器内容以避免显示旧内容
                if (ref.current) {
                    ref.current.innerHTML = ''
                }
            }
        } catch (error) {
            // 处理初始化或其他错误
            console.error('Mermaid initialization failed:', error)
            setError(error instanceof Error ? error.message : 'Failed to render chart')
            if (ref.current) {
                ref.current.innerHTML = ''
            }
        }
    }, [chart, chartId])

    useEffect(() => {
        setReady(true)
        return () => {
            // 清理工作
            if (ref.current) {
                ref.current.innerHTML = ''
            }
        }
    }, [])

    useEffect(() => {
        if (ready) {
            renderChart()
        }
    }, [ready, renderChart])

    // 如果 mermaid 不可用，显示友好的提示信息
    if (mermaidAvailable === false) {
        return (
            <div className="mermaid-placeholder">
                <p>Mermaid library is not available. To enable chart rendering, please install mermaid:</p>
                <code>npm install mermaid</code>
            </div>
        );
    }

    if (!ready) return null
    if (error) return <div className="mermaid-error">图表渲染失败</div>

    return (
        <div className="mermaid-wrapper">
            <div ref={ref} className="mermaid-container" />
        </div>
    )
}