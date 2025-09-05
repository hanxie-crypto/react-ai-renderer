import React, { useState } from 'react';

export interface ThinkProps {
    content: string;
    children?: React.ReactNode;
}

export const Think: React.FC<ThinkProps> = ({ content, children }) => {
    const [isExpanded, setIsExpanded] = useState(true);
    let thinkContent = content || children;
    if (!thinkContent) {
        return <div></div>;
    }

    return (
        <div className="funq-think border rounded-lg p-3 mb-3 bg-blue-50 border-blue-200">
            <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                        </svg>
                    </div>
                    <span className="font-medium text-sm">AI 思考过程</span>
                </div>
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

            {isExpanded && (
                <div className="mt-3 pt-3 border-t border-blue-200">
                    <blockquote className="text-sm text-blue-800 bg-blue-100 p-2 rounded">
                        {typeof thinkContent === 'string' ? decodeURIComponent(thinkContent) : thinkContent}
                    </blockquote>
                </div>
            )}
        </div>
    );
};