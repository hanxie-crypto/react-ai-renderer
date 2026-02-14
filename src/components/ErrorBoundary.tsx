import React from 'react';

interface ErrorBoundaryProps {
    content: any;
    children: React.ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {


    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        // 可以在这里记录错误信息
    }

    componentDidUpdate(prevProps: ErrorBoundaryProps) {
        // 当 content 变化时，重置错误状态，允许重新渲染
        if (this.state.hasError && prevProps.content !== this.props.content) {
            this.setState({ hasError: false });
        }
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    {this.props.content}
                </div>
            );
        }
        return this.props.children;
    }
}