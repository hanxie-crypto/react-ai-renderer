import React, { useState } from 'react';

// TodoList 组件实现
export interface TodoListProps {
  title: string;
  id: string;
  children: React.ReactNode;
}

export const TodoList: React.FC<TodoListProps> = ({ title, id, children }) => {
  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      backgroundColor: 'white',
      width: '100%',
      marginBottom: '1rem',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
    }}>
      <div style={{
        borderBottom: '1px solid #e5e7eb',
        padding: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <h3 style={{
            fontWeight: 500,
            fontSize: '1.125rem',
            color: '#1f2937',
            margin: 0
          }}>{title}</h3>
          <span style={{
            fontSize: '0.75rem',
            color: '#6b7280',
            backgroundColor: '#f3f4f6',
            padding: '0.25rem 0.5rem',
            borderRadius: '0.25rem'
          }}>
            {id}
          </span>
        </div>
      </div>
      <div style={{ padding: '0.5rem' }}>
        {children}
      </div>
    </div>
  );
};

// TodoItem 组件实现
export interface TodoItemProps {
  title: string;
  id: string;
  status?: 'todo' | 'in-progress' | 'done' | 'failed';
  children: React.ReactNode;
  onClick?: () => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ title, id, status = 'todo', children, onClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // 状态图标
  const getStatusIcon = () => {
    switch (status) {
      case 'todo':
        return (
          <div style={{
            width: '1rem',
            height: '1rem',
            borderRadius: '50%',
            border: '2px solid #9ca3af'
          }}></div>
        );
      case 'in-progress':
        return (
          <div style={{
            width: '1rem',
            height: '1rem',
            borderRadius: '50%',
            border: '2px solid #3b82f6',
            borderTopColor: 'transparent',
            animation: 'spin 1s linear infinite'
          }}></div>
        );
      case 'done':
        return (
          <div style={{
            width: '1rem',
            height: '1rem',
            borderRadius: '50%',
            backgroundColor: '#10b981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg style={{ width: '0.75rem', height: '0.75rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        );
      case 'failed':
        return (
          <div style={{
            width: '1rem',
            height: '1rem',
            borderRadius: '50%',
            backgroundColor: '#ef4444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg style={{ width: '0.75rem', height: '0.75rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </div>
        );
      default:
        return (
          <div style={{
            width: '1rem',
            height: '1rem',
            borderRadius: '50%',
            border: '2px solid #9ca3af'
          }}></div>
        );
    }
  };

  // 状态文本
  const getStatusText = () => {
    switch (status) {
      case 'todo': return '待办';
      case 'in-progress': return '进行中';
      case 'done': return '已完成';
      case 'failed': return '失败';
      default: return '待办';
    }
  };

  // 状态样式
  const getStatusStyle = () => {
    switch (status) {
      case 'done':
        return { backgroundColor: '#dcfce7', color: '#166534' };
      case 'in-progress':
        return { backgroundColor: '#dbeafe', color: '#1e40af' };
      case 'failed':
        return { backgroundColor: '#fee2e2', color: '#b91c1c' };
      default:
        return { backgroundColor: '#f3f4f6', color: '#6b7280' };
    }
  };

  // 展开图标
  const ExpandIcon = () => (
    <svg style={{ width: '1rem', height: '1rem', color: '#6b7280' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
  );

  // 收起图标
  const CollapseIcon = () => (
    <svg style={{ width: '1rem', height: '1rem', color: '#6b7280' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>
    </svg>
  );

  return (
    <div 
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: '0.5rem',
        marginBottom: '0.5rem',
        backgroundColor: 'white',
        transition: 'box-shadow 0.15s ease-in-out'
      }}
    >
      <div 
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem',
          padding: '0.75rem',
          borderRadius: '0.5rem',
          cursor: 'pointer'
        }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* 状态图标 */}
        <div style={{ marginTop: '0.125rem', display: 'flex', alignItems: 'center' }}>
          {getStatusIcon()}
        </div>

        {/* 内容区域 */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{
              fontWeight: 500,
              fontSize: '0.875rem',
              color: '#1f2937',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>{title}</span>
            <span style={{
              fontSize: '0.75rem',
              color: '#6b7280',
              backgroundColor: '#f3f4f6',
              padding: '0.125rem 0.375rem',
              borderRadius: '0.25rem'
            }}>
              {id}
            </span>
            <span 
              style={{
                fontSize: '0.75rem',
                padding: '0.125rem 0.375rem',
                borderRadius: '0.25rem',
                whiteSpace: 'nowrap',
                ...getStatusStyle()
              }}
            >
              {getStatusText()}
            </span>
          </div>
          {!isExpanded && (
            <div style={{
              fontSize: '0.875rem',
              color: '#4b5563',
              marginTop: '0.25rem',
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {children}
            </div>
          )}
        </div>
        
        {/* 展开/收起图标 */}
        <div style={{ marginTop: '0.125rem', display: 'flex', alignItems: 'center' }}>
          {isExpanded ? <CollapseIcon /> : <ExpandIcon />}
        </div>
      </div>
      
      {/* 详细内容区域 */}
      {isExpanded && (
        <div style={{
          padding: '0 0.75rem 0.75rem 0.75rem',
          borderTop: '1px solid #f3f4f6'
        }}>
          <div style={{
            fontSize: '0.875rem',
            color: '#374151'
          }}>
            {children}
          </div>
          {onClick && (
            <button
              style={{
                marginTop: '0.5rem',
                fontSize: '0.875rem',
                color: '#2563eb',
                fontWeight: 500,
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
            >
              查看详情
            </button>
          )}
        </div>
      )}
    </div>
  );
};