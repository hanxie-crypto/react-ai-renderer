import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import ReactAIRenderer from '../src/ReactAIRenderer';
import { ComponentHandler } from '../src/types';
import * as FormComponents from './components/FormComponents';
import * as TableComponents from './components/TableComponents';
import * as CardComponents from './components/CardComponents';
import * as FunQDebugComponents from './components/FunQDebugComponents';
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
# AI 助手分析报告

## 基础 Markdown 示例

这是一个包含各种 Markdown 元素的示例：

1. 有序列表项一
2. 有序列表项二
3. 有序列表项三

### 代码块示例

\`\`\`javascript
function helloWorld() {
  console.log('Hello, World!');
  return true;
}
\`\`\`

### 表格示例

| 产品名称 | 价格 | 状态 |
|---------|------|------|
| 产品A   | ¥100 | 在售 |
| 产品B   | ¥200 | 缺货 |

## 自定义组件示例

<Card>
  <CardTitle>用户信息卡片</CardTitle>
  <CardContent>
    <p>用户名: 张三</p>
    <p>邮箱: zhangsan@example.com</p>
  </CardContent>
</Card>

<FunQDebug type='分析任务' />
<FunQDebug type='分析任务' staging='数据收集'>正在收集用户数据...</FunQDebug>
<FunQDebug type='分析任务' staging='数据分析'>分析发现用户偏好技术类内容</FunQDebug>
<FunQDebug type='分析任务' staging='生成建议'></FunQDebug>
建议为用户推荐更多技术类文章和教程。
<FunQDebug type='分析任务' staging='完成' />

## Todo List 示例

<TodoList title="项目开发计划" id="project_plan_001">
  <TodoItem title="需求分析" id="task1" status="done">
    已完成需求文档编写和评审，确定了核心功能模块。
  </TodoItem>
  <TodoItem title="技术选型" id="task2" status="in-progress">
    正在评估不同技术方案的优劣，包括React、Vue和Angular框架的对比分析...
  </TodoItem>
  <TodoItem title="原型设计" id="task3" status="todo">
    待处理，需要根据需求文档设计用户界面原型。
  </TodoItem>
  <TodoItem title="开发实现" id="task4" status="todo">
    待处理，按照技术选型结果进行具体功能开发。
  </TodoItem>
</TodoList>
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

  // FunQDebug 相关组件
  FunQDebug: FunQDebugComponents.FunQDebug,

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
          <div style={{ padding: '15px' }}>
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
                // 处理FunQDebug的渲染事件
                if (componentName === 'FunQDebug') {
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