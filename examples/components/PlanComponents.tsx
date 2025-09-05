import React, { useState } from 'react';

// PlanList 组件实现
export interface PlanListProps {
  title: string;
  id: string;
  children: React.ReactNode;
}

export const PlanList: React.FC<PlanListProps> = ({ title, id, children }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  // 展开图标
  const ExpandIcon = () => (
    <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
  );

  // 收起图标
  const CollapseIcon = () => (
    <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>
    </svg>
  );
  
  return (
    <div className="border border-gray-200 rounded-lg bg-white w-full mb-4">
      {/* 标题区域 */}
      <div 
        className="flex items-center justify-between cursor-pointer p-4 hover:bg-gray-50"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm">{title}</span>
          <span className="text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
            {id}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {isExpanded ? <CollapseIcon /> : <ExpandIcon />}
        </div>
      </div>

      {/* 内容区域 */}
      {isExpanded && (
        <div className="border-t border-gray-200">
          <div className="p-2">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

// PlanItem 组件实现
export interface PlanItemProps {
  title: string;
  id: string;
  status?: 'pending' | 'processing' | 'completed' | 'failed';
  children: React.ReactNode;
}

export const PlanItem: React.FC<PlanItemProps> = ({ title, id, status = 'pending', children }) => {
  // 状态图标
  const getStatusIcon = () => {
    switch (status) {
      case 'pending':
        return (
          <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
        );
      case 'processing':
        return (
          <div className="w-4 h-4 animate-spin border-2 border-orange-500 border-t-transparent rounded-full"></div>
        );
      case 'completed':
        return (
          <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        );
      case 'failed':
        return (
          <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
        );
    }
  };

  // 状态文本
  const getStatusText = () => {
    switch (status) {
      case 'pending': return '待处理';
      case 'processing': return '处理中';
      case 'completed': return '已完成';
      case 'failed': return '失败';
      default: return '待处理';
    }
  };

  // 状态样式
  const getStatusStyle = () => {
    switch (status) {
      case 'completed':
        return { backgroundColor: '#dcfce7', color: '#166534' };
      case 'processing':
        return { backgroundColor: '#ffedd5', color: '#ea580c' };
      case 'failed':
        return { backgroundColor: '#fee2e2', color: '#b91c1c' };
      default:
        return { backgroundColor: '#f3f4f6', color: '#6b7280' };
    }
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      {/* 状态图标 */}
      <div className="mt-0.5">
        {getStatusIcon()}
      </div>

      {/* 内容区域 */}
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-sm">{title}</span>
          <span className="text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
            {id}
          </span>
          <span 
            className="text-xs px-1.5 py-0.5 rounded whitespace-nowrap"
            style={getStatusStyle()}
          >
            {getStatusText()}
          </span>
        </div>
        <div className="text-sm text-gray-600 mt-1">
          {children}
        </div>
      </div>
    </div>
  );
};