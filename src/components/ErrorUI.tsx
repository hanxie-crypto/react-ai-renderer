import React, { useState } from 'react';

// 定义 ErrorUI 组件
export const ErrorUI: React.FC<{ error: Error, onAutoFix: () => void }> = ({ error, onAutoFix }) => {
    return (
        <div style={{
            backgroundColor: '#fdd',
            border: '1px solid #f00',
            padding: '10px',
            borderRadius: '5px',
            margin: '10px 0'
        }}>
            <h3>错误</h3>
            <p>{error.message}</p>
            <button onClick={onAutoFix}>自动修复</button>
        </div>
    );
};

// 定义 ErrorUIContainer 组件
export const ErrorUIContainer: React.FC<{ error: Error, content: React.ReactNode, onAutoFix: () => void }> = ({ error, content, onAutoFix }) => {
    const [showError, setShowError] = useState(true);

    const handleToggle = () => {
        setShowError(!showError);
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <button onClick={handleToggle} disabled={!showError}>
                    显示错误
                </button>
                <button onClick={handleToggle} disabled={showError}>
                    显示主内容
                </button>
            </div>
            {showError ? (
                <ErrorUI error={error} onAutoFix={onAutoFix} />
            ) : (
                <div style={{ fontSize: '14px', backgroundColor: 'transparent' }}>
                    {content}
                </div>
            )}
        </div>
    );
};