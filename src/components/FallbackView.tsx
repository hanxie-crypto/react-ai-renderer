import React from 'react';

interface FallbackViewProps {
    fallback: React.ReactNode;
    children: React.ReactNode;
    /** 错误状态变化时的回调函数 */
    onErrorChange?: (hasError: boolean, error?: Error) => void;
}

interface FallbackViewState {
    hasError: boolean;
    error?: Error;
}

export class FallbackView extends React.Component<FallbackViewProps, FallbackViewState> {
    constructor(props: FallbackViewProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        // 通知父组件错误状态
        if (this.props.onErrorChange) {
            this.props.onErrorChange(true, error);
        }
    }

    componentDidUpdate(prevProps: FallbackViewProps, prevState: FallbackViewState) {
   
     // 当 fallback 或 children 变化时，重置错误状态，允许重新渲染
        if (this.state.hasError && (
            prevProps.fallback !== this.props.fallback ||
            prevProps.children !== this.props.children
        )) {
            this.setState({ hasError: false, error: undefined });
        }
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

