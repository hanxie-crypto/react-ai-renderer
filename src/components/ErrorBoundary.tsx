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