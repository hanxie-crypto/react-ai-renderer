import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import ReactAIRenderer from '../src/ReactAIRenderer';
import { ComponentHandler } from '../src/types';
import * as FormComponents from './components/FormComponents';
import * as TableComponents from './components/TableComponents';
import * as CardComponents from './components/CardComponents';
import * as ThinkComponents from './components/ThinkComponents';
import * as DebugComponents from './components/DebugComponents';
import * as PlanComponents from './components/PlanComponents';
import * as TodoComponents from './components/TodoComponents';

// 流式输出模拟 Hook
const useStreamingSimulation = (content: string, speed: number = 100) => {
  const [streamedContent, setStreamedContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const startStreaming = () => {
    setIsStreaming(true);
    setIsPaused(false);
  };

  const pauseStreaming = () => {
    setIsPaused(true);
  };

  const resetStreaming = () => {
    setIsStreaming(false);
    setIsPaused(false);
    setStreamedContent('');
    setCurrentIndex(0);
  };

  // 模拟流式输出逻辑
  useEffect(() => {
    if (!isStreaming || isPaused || currentIndex >= content.length) return;

    const timer = setTimeout(() => {
      const nextIndex = Math.min(currentIndex + Math.floor(Math.random() * 10) + 1, content.length);
      setStreamedContent(content.slice(0, nextIndex));
      setCurrentIndex(nextIndex);

      if (nextIndex >= content.length) {
        setIsStreaming(false);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [isStreaming, isPaused, currentIndex, content, speed]);

  return {
    streamedContent,
    isStreaming,
    isPaused,
    startStreaming,
    pauseStreaming,
    resetStreaming
  };
};

// 统一的流式内容，整合所有功能
const unifiedStreamingContent = `
🌐 Server returned an HTML error page. BASE_URL configuration may be incorrect or service unavailable.

Original error: <!doctype html><html lang="en"><head><title>Example Domain</title><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{background:#eee;width:60vw;margin:15vh auto;font-family:system-ui,sans-serif}h1{font-size:1.5em}div{opacity:0.8}a:link,a:visited{color:#348}</style><body><div><h1>Example Domain</h1><p>This domain is for use in documentation examples without needing permission. Avoid use in operations.<p><a href="https://iana.org/domains/example">Learn more</a></div></body></html>
`;

// 自定义组件映射
const customComponents = {
  // 表单相关组件
  Input: FormComponents.Input,
  Textarea: FormComponents.Textarea,
  Select: FormComponents.Select,
  Checkbox: FormComponents.Checkbox,
  Radio: FormComponents.Radio,
  Button: FormComponents.Button,

  // 表格相关组件
  Table: TableComponents.Table,
  TableHeader: TableComponents.TableHeader,
  TableRow: TableComponents.TableRow,
  TableCell: TableComponents.TableCell,

  // 卡片相关组件
  Card: CardComponents.Card,
  CardTitle: CardComponents.CardTitle,
  CardContent: CardComponents.CardContent,
  CardActions: CardComponents.CardActions,

  // Debug 相关组件
  Debug: DebugComponents.Debug,
  FunQDebug: DebugComponents.Debug,

  // Think 相关组件
  Think: ThinkComponents.Think,
  FunQThink: ThinkComponents.Think,

  // Plan 相关组件
  PlanList: PlanComponents.PlanList,
  PlanItem: PlanComponents.PlanItem,

  // Todo 相关组件
  TodoList: TodoComponents.TodoList,
  TodoItem: TodoComponents.TodoItem
};

const allComponentHandlers: ComponentHandler[] = [
  {
    name: 'TodoList', component: TodoComponents.TodoList, selfClosing: false, onRender: (item, scope) => {
      // 当TodoList渲染时，设置一个全局状态来打开右侧区域
      if (scope && scope.setShowTodoDetail) {
        scope.setShowTodoDetail(true);
        // 设置TodoList的信息到右侧区域
        if (item.props) {
          scope.setSelectedTodoList({
            title: item.props.title,
            id: item.props.id,
            content: item.children
          });
        }
      }
    }
  }
];



// 流式输出模拟组件
const StreamingSimulator = () => {
  const [speed, setSpeed] = useState(100);
  const [selectedTodo, setSelectedTodo] = useState<{ title: string, content: React.ReactNode } | null>(null);
  const [debugMessages, setDebugMessages] = useState<string[]>([]);
  const [showTodoDetail, setShowTodoDetail] = useState(false);
  const [selectedTodoList, setSelectedTodoList] = useState<{ title: string, id: string, content: any } | null>(null);
  const {
    streamedContent,
    isStreaming,
    isPaused,
    startStreaming,
    pauseStreaming,
    resetStreaming
  } = useStreamingSimulation(unifiedStreamingContent, speed);

  // 创建作用域对象，传递给ReactAIRenderer
  const rendererScope = {
    setSelectedTodo,
    setShowTodoDetail,
    setSelectedTodoList,
    showTodoDetail,
    selectedTodoList
  };

  return (
    <div >
      <div style={{ margin: '24px 0', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <button
          onClick={startStreaming}
          disabled={isStreaming && !isPaused}
          style={{ padding: '6px 12px' }}
        >
          {isPaused ? '继续' : '开始'}
        </button>
        <button
          onClick={pauseStreaming}
          disabled={!isStreaming || isPaused}
          style={{ padding: '6px 12px' }}
        >
          暂停
        </button>
        <button
          onClick={()=> {
            setShowTodoDetail(false);
            resetStreaming();
          }}
          style={{ padding: '6px 12px' }}
        >
          重置
        </button>

        <label style={{ display: 'flex', alignItems: 'center', fontSize: '14px' }}>
          速度:
          <input
            type="range"
            min="50"
            max="500"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            style={{ marginLeft: '5px', width: '80px' }}
          />
          <span style={{ marginLeft: '5px' }}>{speed}ms</span>
        </label>
      </div>

      {/* 双栏布局 */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '12px', height: 'calc(100vh - 340px)' }}>
        {/* 左侧内容区域 */}
        <div style={{ flex: 1, height: '100%', overflow: 'auto', border: '1px solid #ccc', borderRadius: '5px' }}>
          <div className='markdown-body-container'>
            <ReactAIRenderer
              components={customComponents}
              componentHandlers={allComponentHandlers}
              scope={rendererScope}
              onRender={(componentName: string, props: any, children: React.ReactNode) => {
                // 处理TodoItem的点击事件
                if (componentName === 'TodoItem') {
                  setSelectedTodo({
                    title: props.title,
                    content: children
                  });
                }
                // 处理Debug的渲染事件
                if (componentName === 'Debug') {
                  const message = props.staging ?
                    `${props.type} - ${props.staging}` :
                    props.type;
                  setDebugMessages(prev => [...prev, message]);
                }
              }}
            >
              {streamedContent}
            </ReactAIRenderer>
          </div>
        </div>

        {/* 右侧详细内容区域 */}
        {showTodoDetail ? <div style={{ flex: 1, padding: '12px', border: '1px solid #eee', borderRadius: '5px', height: '100%', overflow: 'auto' }}>
          <h3>详细内容</h3>
          {selectedTodoList ? (
            <div>
              <h4>{selectedTodoList.title} <span style={{ fontSize: '0.8em', color: '#666' }}>({selectedTodoList.id})</span></h4>
              <div>Todo列表已渲染</div>
            </div>
          ) : selectedTodo ? (
            <div>
              <h4>{selectedTodo.title}</h4>
              <div>{selectedTodo.content}</div>
            </div>
          ) : (
            <p>点击左侧Todo项查看详细内容，或等待TodoList渲染自动打开此区域</p>
          )}

          {/* 调试信息展示区域 */}
          <div style={{ marginTop: '20px' }}>
            <h4>调试信息</h4>
            {debugMessages.length > 0 ? (
              <ul>
                {debugMessages.map((msg, index) => (
                  <li key={index}>{msg}</li>
                ))}
              </ul>
            ) : (
              <p>暂无调试信息</p>
            )}
          </div>
        </div>
          : null}
      </div>
    </div>
  );
};

// 创建应用组件
const App = () => {
  return (
    <div style={{ padding: '8px', fontFamily: 'sans-serif' }}>
      <h1>React AI Renderer 流式输出示例</h1>
      <p>演示 React AI Renderer 的流式 Markdown 和 MDX 内容渲染功能。</p>

      {/* 统一的流式内容展示 */}
      <StreamingSimulator />
    </div>
  );
};

// 渲染应用
const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);