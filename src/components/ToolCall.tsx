import React, { useState } from 'react';

export interface ToolCallProps {
    toolCall: {
        toolCallName: string;
        state: 'loading' | 'done' | 'error' | string;
        startTime?: number;
        endTime?: number;
        executionTime?: number;
        toolCallArgs?: string;
        delta?: string;
    };
    children?: React.ReactNode;
}

export const ToolCall: React.FC<ToolCallProps> = ({ toolCall, children }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const getStateIcon = () => {
        switch (toolCall.state) {
            case 'loading':
                return <div className="w-4 h-4 animate-spin border-2 border-blue-500 border-t-transparent rounded-full" />;
            case 'done':
                return <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>;
            case 'error':
                return <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </div>;
            default:
                return <div className="w-4 h-4 animate-spin border-2 border-blue-500 border-t-transparent rounded-full" />;
        }
    };

    const getStateText = () => {
        switch (toolCall.state) {
            case 'loading':
                return '执行中...';
            case 'done':
                return '执行完成';
            case 'error':
                return '执行出错';
            default:
                return '执行中...';
        }
    };

    const getStateClass = () => {
        switch (toolCall.state) {
            case 'loading':
                return 'bg-blue-50 border-blue-200';
            case 'done':
                return 'bg-green-50 border-green-200';
            case 'error':
                return 'bg-red-50 border-red-200';
            default:
                return 'bg-blue-50 border-blue-200';
        }
    };

    // 解析工具调用结果，如果是JSON字符串则格式化显示
    const formatResult = (result: string | undefined) => {
        if (!result) return result;

        try {
            // 尝试解析为JSON
            const parsed = JSON.parse(result);
            return JSON.stringify(parsed, null, 2);
        } catch (e) {
            // 如果不是有效的JSON，直接返回原始字符串
            return result;
        }
    };

    return (
        <div className={`funq-tool-call border rounded-lg p-3 mb-3 ${getStateClass()}`}>
            <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2">
                    {getStateIcon()}
                    <span className="font-medium text-sm">工具调用: {toolCall.toolCallName}</span>
                    <span className="text-xs text-muted-foreground">{getStateText()}</span>
                </div>
                <div className="flex items-center gap-2">
                    {toolCall.startTime && (
                        <span className="text-xs text-muted-foreground">
                            开始: {new Date(toolCall.startTime).toLocaleTimeString()}
                        </span>
                    )}
                    {toolCall.endTime && toolCall.executionTime && (
                        <span className="text-xs text-muted-foreground">
                            耗时: {toolCall.executionTime}ms
                        </span>
                    )}
                    <div className="w-4 h-4 text-muted-foreground">
                        {isExpanded ? (
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>
                            </svg>
                        ) : (
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        )}
                    </div>
                </div>
            </div>

            {isExpanded && (
                <div className="mt-3 pt-3 border-t border-border">
                    {toolCall.toolCallArgs && (
                        <div className="mb-3">
                            <h4 className="text-sm font-medium mb-1">参数:</h4>
                            <pre className="text-xs bg-muted p-2 rounded overflow-x-auto break-words whitespace-pre-wrap">
                                {toolCall.toolCallArgs}
                            </pre>
                        </div>
                    )}

                    {(toolCall.delta || toolCall.state === 'error') && (
                        <div>
                            <h4 className="text-sm font-medium mb-1">结果:</h4>
                            <div className={`text-sm p-2 rounded ${toolCall.state === 'error' ? 'bg-red-100 text-red-800' : 'bg-muted'}`}>
                                {toolCall.state === 'error' ? (
                                    <pre className="whitespace-pre-wrap break-words overflow-x-auto">
                                        {formatResult(toolCall.delta) || '工具执行出错'}
                                    </pre>
                                ) : (
                                    <pre className="whitespace-pre-wrap break-words overflow-x-auto">
                                        {formatResult(toolCall.delta)}
                                    </pre>
                                )}
                            </div>
                        </div>
                    )}
                    {children && (
                        <div className="mt-2">
                            {children}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ToolCall;