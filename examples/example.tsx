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
// 基础 Markdown 内容示例
const basicContent = `
# 旅行规划助手

## 行程概览

本次旅行将包含以下景点：

1. 长城
2. 故宫
3. 天坛

### 预算估算

| 项目 | 费用 |
| ---- | ---- |
| 交通 | ¥2000 |
| 住宿 | ¥3000 |
| 餐饮 | ¥1500 |

\`\`\`javascript
function travelPlan() {
  console.log('开始旅行规划');
  return {
    destination: '北京',
    duration: '5天',
    budget: 6500
  };
}
\`\`\`

## 链接示例

访问 [旅游攻略](https://travel.example.com) 获取更多信息。

## 文本样式

支持 **粗体**、*斜体* 和 ~~删除线~~ 文本。
`;

// GitHub 样式示例内容
const githubStyleContent = `
# GitHub 样式示例

这是一个展示 GitHub Markdown 样式的示例页面，包含了各种常见的 Markdown 元素。

## 标题层级

### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题

## 文本格式

这是**粗体文本**，这是*斜体文本*，这是~~删除线文本~~。

这是\`行内代码\`示例。

## 列表

### 无序列表
- 项目 1
- 项目 2
  - 嵌套项目 2.1
  - 嵌套项目 2.2
- 项目 3

### 有序列表
1. 第一项
2. 第二项
3. 第三项
   1. 嵌套第一项
   2. 嵌套第二项

### 任务列表
- [x] 已完成的任务
- [ ] 未完成的任务
- [x] 另一个已完成的任务

## 引用

> 这是一个引用块。
> 
> 可以包含多行内容。
> 
> > 这是嵌套引用

## 代码块

\`\`\`javascript
// JavaScript 代码示例
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));
\`\`\`

\`\`\`python
# Python 代码示例
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
\`\`\`

\`\`\`typescript
// TypeScript 代码示例
interface User {
  name: string;
  age: number;
}

const user: User = {
  name: "John",
  age: 30
};
\`\`\`

## 表格

| 功能 | 状态 | 优先级 |
|------|------|--------|
| 用户登录 | ✅ 完成 | 高 |
| 数据展示 | 🚧 进行中 | 中 |
| 报表导出 | ⏳ 待开始 | 低 |

## 链接和图片

访问 [GitHub](https://github.com) 了解更多。

这是一个图片示例：![示例图片](https://via.placeholder.com/400x200?text=示例图片)

## 分隔线

---

## 强调

**重要提示**：这是非常重要的内容！

*注意*：这是需要注意的内容。

## 数学公式（如果支持）

行内公式：$E = mc^2$

块级公式：

$$
\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}
$$

## 脚注

这是一个带脚注的文本[^1]。

[^1]: 这是脚注的内容。
`;

// AI 推理过程示例
const aiReasoningContent = `
正在分析用户输入以生成适当的响应。首先，我需要理解用户的问题背景，然后检索相关知识，最后组织语言形成回答。

根据您的问题，我建议采取以下步骤：

1. **问题分析**：仔细分析问题的核心要点
2. **信息检索**：查找相关资料和解决方案
3. **方案制定**：制定可行的解决方案
4. **实施建议**：提供具体的实施步骤

\`\`\`mermaid
graph TD
  A[问题分析] --> B{权限验证}
  B -->|验证通过| C[处理业务逻辑]
  B -->|验证失败| D[返回错误信息]
  C --> E[生成响应数据]
  E --> F[返回给用户]
\`\`\`
`;

// 表单示例内容
const formContent = `
### 旅行信息收集表单

<Card>
  <CardTitle>旅行信息收集</CardTitle>
  <CardContent>
    <Input label="姓名" placeholder="请输入姓名" />
    <Input label="邮箱" type="email" placeholder="请输入邮箱" />
    <Select label="目的地偏好">
      <option value="">请选择</option>
      <option value="beijing">北京</option>
      <option value="shanghai">上海</option>
      <option value="guangzhou">广州</option>
      <option value="shenzhen">深圳</option>
    </Select>
    <Select label="旅行时长">
      <option value="">请选择</option>
      <option value="1-3">1-3天</option>
      <option value="4-7">4-7天</option>
      <option value="8-15">8-15天</option>
      <option value="15+">15天以上</option>
    </Select>
    <Textarea label="特殊需求" placeholder="请描述您的特殊需求或偏好" />
    <Checkbox label="同意隐私政策" />
    <Button type="submit">提交</Button>
    <Button type="button" style={{backgroundColor: '#6c757d', marginLeft: '10px'}}>取消</Button>
  </CardContent>
</Card>
`;

// 表格示例内容
const tableContent = `
### 旅行产品信息表

<Card>
  <CardTitle>热门旅游产品</CardTitle>
  <CardContent>
    <Table>
      <TableHeader>
        <TableCell header>产品名称</TableCell>
        <TableCell header>价格</TableCell>
        <TableCell header>行程天数</TableCell>
        <TableCell header>评分</TableCell>
        <TableCell header>状态</TableCell>
      </TableHeader>
      <TableRow>
        <TableCell>北京经典5日游</TableCell>
        <TableCell>¥2999</TableCell>
        <TableCell>5天</TableCell>
        <TableCell>4.8</TableCell>
        <TableCell>热售中</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>上海都市3日游</TableCell>
        <TableCell>¥1899</TableCell>
        <TableCell>3天</TableCell>
        <TableCell>4.6</TableCell>
        <TableCell>热售中</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>广州美食4日游</TableCell>
        <TableCell>¥2299</TableCell>
        <TableCell>4天</TableCell>
        <TableCell>4.7</TableCell>
        <TableCell>热售中</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>深圳科技2日游</TableCell>
        <TableCell>¥1599</TableCell>
        <TableCell>2天</TableCell>
        <TableCell>4.5</TableCell>
        <TableCell>即将开团</TableCell>
      </TableRow>
    </Table>
  </CardContent>
</Card>
`;

// 卡片示例内容
const cardContent = `
### 热门景点推荐

<Card>
  <CardTitle>长城</CardTitle>
  <CardContent>
    <p>世界文化遗产，中国古代的军事防御工程，是一道高大、坚固而连绵不断的长垣，用以限隔敌骑的行动。</p>
    <p><strong>开放时间:</strong> 6:30-19:00</p>
    <p><strong>门票:</strong> 40元</p>
  </CardContent>
  <CardActions>
    <Button type="button">查看详情</Button>
  </CardActions>
</Card>

<Card>
  <CardTitle>故宫</CardTitle>
  <CardContent>
    <p>旧称紫禁城，位于北京中轴线的中心，是中国古代宫廷建筑之精华，是世界上现存规模最大、保存最为完整的木质结构古建筑之一。</p>
    <p><strong>开放时间:</strong> 8:30-17:00</p>
    <p><strong>门票:</strong> 60元</p>
  </CardContent>
  <CardActions>
    <Button type="button">查看详情</Button>
  </CardActions>
</Card>
`;

// 图表示例内容
const chartExamples = [
  {
    title: "旅行路线图",
    content: `
### 北京三日游路线图

\`\`\`mermaid
graph LR
  A[天安门广场] --> B[故宫博物院]
  B --> C[景山公园]
  C --> D[北海公园]
  D --> E[什刹海]
  A --> F[国家博物馆]
  F --> G[王府井大街]
\`\`\`
    `
  },
  {
    title: "预算分配饼图",
    content: `
### 旅行预算分配

\`\`\`mermaid
pie title 旅行预算分配
  "交通" : 30
  "住宿" : 35
  "餐饮" : 20
  "门票" : 10
  "购物" : 5
\`\`\`
    `
  },
  {
    title: "预订流程图",
    content: `
### 酒店预订流程

\`\`\`mermaid
graph TD
  A[选择目的地] --> B{搜索酒店}
  B --> C[筛选条件]
  C --> D[查看酒店详情]
  D --> E{是否满意}
  E -->|是| F[填写预订信息]
  E -->|否| B
  F --> G[确认订单]
  G --> H[支付]
  H --> I[预订成功]
\`\`\`
    `
  }
];

// 图表示例组件
const ChartExample = ({ title, content }: { title: string; content: string }) => {
  return (
    <div style={{ margin: '20px 0', padding: '15px', border: '1px solid #eee', borderRadius: '5px' }}>
      <h3>{title}</h3>
      <ReactAIRenderer>{content}</ReactAIRenderer>
    </div>
  );
};

// 图表示例展示区域
const ChartExamplesSection = () => {
  return (
    <div>
      <h2>图表渲染示例</h2>
      <p>以下是使用 Mermaid 渲染的各种图表示例：</p>
      {chartExamples.map((example, index) => (
        <ChartExample key={index} title={example.title} content={example.content} />
      ))}
    </div>
  );
};

// Plan Action 示例内容
const todoActionContent = `
### 项目计划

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

  // Think 相关组件
  Think: ThinkComponents.Think,

  // Debug 相关组件
  Debug: DebugComponents.Debug,

  // Plan 相关组件
  PlanList: PlanComponents.PlanList,
  PlanItem: PlanComponents.PlanItem,
  TodoList: TodoComponents.TodoList,
  TodoItem: TodoComponents.TodoItem

};

// 自定义加载组件示例
const CustomChartPlaceholder: React.FC<{ componentName?: string }> = ({ componentName = 'Chart' }) => {
  return (
    <div style={{
      border: '2px dashed #3b82f6',
      borderRadius: '12px',
      padding: '24px',
      backgroundColor: '#eff6ff',
      textAlign: 'center',
      minHeight: '120px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px'
    }}>
      <div style={{
        width: '48px',
        height: '48px',
        border: '3px solid #3b82f6',
        borderTopColor: 'transparent',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
      <div style={{ color: '#1e40af', fontWeight: '500' }}>
        正在加载 {componentName} 图表数据...
      </div>
      <div style={{ color: '#60a5fa', fontSize: '12px' }}>
        请稍候，数据正在准备中
      </div>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

// 流式渲染示例内容（模拟组件未完成时的状态）
const streamingContent = `
我来为你生成一个散点图的示例。散点图适合展示两个变量之间的关系，我会创建一些模拟数据来演示。

<ScatterChart data={[ { hoursStudied: 2, examScore: 65, studentCount: 15 } ]} />
`;

// 完整的组件内容（用于对比）
const completeContent = `
我来为你生成一个散点图的示例。散点图适合展示两个变量之间的关系，我会创建一些模拟数据来演示。

<ScatterChart 
  data={[
    { hoursStudied: 2, examScore: 65, studentCount: 15 },
    { hoursStudied: 4, examScore: 72, studentCount: 23 },
    { hoursStudied: 6, examScore: 85, studentCount: 18 }
  ]} 
  series={[
    { name: '学生成绩分布', fill: '#3b82f6', zAxisKey: 'studentCount' }
  ]}
  xAxisKey="hoursStudied"
  yAxisKey="examScore"
  height={400}
  showGrid={true}
  showLegend={true}
  xAxisLabel="学习时间（小时）"
  yAxisLabel="考试成绩"
/>
`;

const allComponentHandlers: ComponentHandler[] = [
  {
    name: 'TodoList',
    component: TodoComponents.TodoList,
    selfClosing: false,
    onRender: (item, scope) => {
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
  },
  // 自定义加载内容示例 - 方式1: 使用自定义 React 组件
  {
    name: 'ScatterChart',
    component: TodoComponents.TodoList, // 这里只是示例，实际应该是 ScatterChart 组件
    selfClosing: true,
    loader: CustomChartPlaceholder
  },
  // 自定义加载内容示例 - 方式2: 使用函数形式
  {
    name: 'LineChart',
    component: TodoComponents.TodoList, // 这里只是示例，实际应该是 LineChart 组件
    selfClosing: true,
    loader: (componentName: string) => (
      <div style={{
        padding: '20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '8px',
        color: 'white',
        textAlign: 'center',
        minHeight: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ fontSize: '24px' }}>📊</div>
        <div style={{ fontWeight: '500' }}>正在加载 {componentName}</div>
        <div style={{ fontSize: '12px', opacity: 0.9 }}>数据准备中，请稍候...</div>
      </div>
    )
  },
  // 自定义加载内容示例 - 方式3: 使用字符串
  {
    name: 'BarChart',
    component: TodoComponents.TodoList, // 这里只是示例，实际应该是 BarChart 组件
    selfClosing: true,
    loader: '📊 正在加载柱状图数据，请稍候...'
  },
  // 自定义加载内容示例 - 方式4: 使用 React 元素
  {
    name: 'PieChart',
    component: TodoComponents.TodoList, // 这里只是示例，实际应该是 PieChart 组件
    selfClosing: true,
    loader: (
      <div style={{
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        padding: '16px',
        backgroundColor: '#f9fafb',
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '8px' }}>⏳</div>
        <div style={{ color: '#6b7280', fontSize: '14px' }}>
          饼图数据加载中...
        </div>
      </div>
    )
  }
]

// Think 示例内容
const thinkContent = `
<Think title="获取函数详情">杭州地域下名为 \`ohyee-test\` 的函数配置了以下环境变量：

- \`LD_LIBRARY_PATH\`: \`/code:/code/lib:/usr/lib:/opt/lib:/usr/local/lib\`
- \`PATH\`: \`/var/fc/lang/python3.10/bin:/usr/local/bin/apache-maven/bin:/usr/local/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/local/ruby/bin:/opt/bin:/code:/code/bin\`
- \`PYTHONPATH\`: \`/opt/python:/code\`

这些环境变量主要用于指定动态链接库路径、系统路径以及 Python 模块搜索路径，确保函数运行时能够正确加载所需的库和模块。如果您需要进一步调整或添加环境变量，请告诉我。</Think>杭州地域下名为 \`ohyee-test\` 的函数配置了以下环境变量：

- \`LD_LIBRARY_PATH\`: \`/code:/code/lib:/usr/lib:/opt/lib:/usr/local/lib\`
- \`PATH\`: \`/var/fc/lang/python3.10/bin:/usr/local/bin/apache-maven/bin:/usr/local/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/local/ruby/bin:/opt/bin:/code:/code/bin\`
- \`PYTHONPATH\`: \`/opt/python:/code\`

这些环境变量主要用于指定动态链接库路径、系统路径以及 Python 模块搜索路径，确保函数运行时能够正确加载所需的库和模块。如果您需要进一步调整或添加环境变量，请告诉我。
`;

// Debug 示例内容
const debugContent = `
<Debug type='答疑任务' />
<Debug type='答疑任务' staging='理解用户问题'>用户想了解函数计算支持的运行时（runtime）有哪些。</Debug>
<Debug type='答疑任务' staging='规划解决方案'>根据已有的文档信息，可以直接提供函数计算支持的运行时列表。</Debug>
<Debug type='答疑任务' staging='按照规划实施'></Debug>
根据阿里云函数计算的官方文档，函数计算支持以下运行时环境：
- Node.js: 包括多个版本如 nodejs8, nodejs10, nodejs12, nodejs14, nodejs16, nodejs18, nodejs20。
- Python: 支持 python3, python3.9, python3.10 等版本。
- Java: 提供了 java8 和 java11 的支持。
- PHP: 支持 php7.2。
- .NET Core: 支持 dotnetcore3.1。
- Go: 提供 go1 的支持。
- 自定义运行时: 可以使用 custom 和 custom.debian10。
- 自定义容器: 使用 custom-container。
更多信息可以参考[函数计算-操作指南（函数）-代码开发-代码开发概述](https://help.aliyun.com/zh/functioncompute/fc-3-0/user-guide/code-development-overview)。
<Debug type='答疑任务' staging='总结结果' />
以上是函数计算当前支持的所有运行时环境。如果您需要更详细的说明或特定版本的信息，请查阅相关文档。
<Debug type='答疑任务' staging='进一步思考'>如果用户有特定语言或框架的需求，可以进一步探讨如何在函数计算中实现。</Debug>
<Think>如果用户有特定语言或框架的需求，可以进一步探讨如何在函数计算中实现。</Think>
`;

// 创建应用组件
const App = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>React AI Renderer 示例</h1>
      <p>一个专为 AI 应用程序设计的 React 渲染器，支持流式 Markdown 和 MDX 内容渲染。</p>

      <h2>基础 Markdown 渲染</h2>
      <ReactAIRenderer>{basicContent}</ReactAIRenderer>

      <h2>GitHub 样式示例</h2>
      <div style={{ marginBottom: '30px' }}>
        <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f3f4f6', borderRadius: '8px' }}>
          <h3>说明</h3>
          <p>通过 <code>useGithubStyles</code> 属性可以启用 GitHub 风格的 Markdown 样式，让渲染的内容更接近 GitHub 的显示效果。</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
          <div style={{ padding: '15px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0, color: '#6b7280', fontSize: '14px', fontWeight: 'normal' }}>
              未启用 GitHub 样式 (useGithubStyles=false)
            </h3>
            <ReactAIRenderer useGithubStyles={false}>
              {githubStyleContent}
            </ReactAIRenderer>
          </div>
          
          <div style={{ padding: '15px', border: '1px solid #e5e7eb', borderRadius: '8px', backgroundColor: '#f9fafb' }}>
            <h3 style={{ marginTop: 0, color: '#059669', fontSize: '14px', fontWeight: 'normal' }}>
              ✅ 启用 GitHub 样式 (useGithubStyles=true)
            </h3>
            <ReactAIRenderer useGithubStyles={true}>
              {githubStyleContent}
            </ReactAIRenderer>
          </div>
        </div>

        <div style={{ padding: '15px', border: '1px solid #3b82f6', borderRadius: '8px', backgroundColor: '#eff6ff' }}>
          <h3 style={{ marginTop: 0, color: '#1e40af' }}>完整 GitHub 样式示例</h3>
          <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '15px' }}>
            以下内容展示了完整的 GitHub Markdown 样式效果：
          </p>
          <ReactAIRenderer useGithubStyles={true}>
            {githubStyleContent}
          </ReactAIRenderer>
        </div>
      </div>

      <h2>AI 推理过程展示</h2>
      <ReactAIRenderer>{aiReasoningContent}</ReactAIRenderer>

      <h2>自定义-表单组件示例</h2>
      <ReactAIRenderer components={customComponents} >{formContent}</ReactAIRenderer>

      <h2>自定义-表格组件示例</h2>
      <ReactAIRenderer components={customComponents} >{tableContent}</ReactAIRenderer>

      <h2>自定义-卡片组件示例</h2>
      <ReactAIRenderer components={customComponents} >{cardContent}</ReactAIRenderer>

      <h2>自定义-Think 组件示例</h2>
      <ReactAIRenderer components={customComponents} >{thinkContent}</ReactAIRenderer>

      <h2>自定义-Debug 组件示例</h2>
      <ReactAIRenderer components={customComponents} componentHandlers={allComponentHandlers}>{debugContent}</ReactAIRenderer>

      <h2>图表组件示例</h2>
      <ChartExamplesSection />

      <h2>ToDo List场景</h2>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          <ReactAIRenderer components={customComponents} componentHandlers={allComponentHandlers}>{todoActionContent}</ReactAIRenderer>
        </div>
      </div>

      <h2>自定义占位组件示例</h2>
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f3f4f6', borderRadius: '8px' }}>
        <h3>说明</h3>
        <p>在流式渲染过程中，当组件属性还未完全解析完成时：</p>
        <ul>
          <li><strong>如果设置了 loader</strong>：会显示自定义加载组件</li>
          <li><strong>如果没有设置 loader</strong>：保持空白，直到组件完整输出（适合快速完成的简单组件）</li>
        </ul>
        <p style={{ marginTop: '10px' }}>以下是不同的加载组件使用方式：</p>
        <ul>
          <li><strong>方式1（自定义组件）</strong>：使用自定义 React 组件作为加载内容</li>
          <li><strong>方式2（函数形式）</strong>：使用函数动态生成加载内容</li>
          <li><strong>方式3（字符串）</strong>：使用简单的字符串作为加载内容</li>
          <li><strong>方式4（React 元素）</strong>：直接使用 React 元素作为加载内容</li>
        </ul>
      </div>

      <h3>流式渲染示例（组件未完成时显示加载）</h3>
      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
        <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '15px' }}>
          以下内容模拟流式渲染过程中组件属性还未完全解析的情况：
        </p>
        <ReactAIRenderer 
          components={customComponents} 
          componentHandlers={allComponentHandlers}
        >
          {streamingContent}
        </ReactAIRenderer>
      </div>

      <h3>完整组件渲染示例（对比）</h3>
      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
        <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '15px' }}>
          当组件属性完全解析后，会正常渲染实际组件：
        </p>
        <ReactAIRenderer 
          components={customComponents} 
          componentHandlers={allComponentHandlers}
        >
          {completeContent}
        </ReactAIRenderer>
      </div>

      <h3>不同占位组件样式展示</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div style={{ padding: '15px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
          <h4 style={{ marginTop: 0 }}>方式1: 自定义组件</h4>
          <ReactAIRenderer 
            components={customComponents} 
            componentHandlers={allComponentHandlers}
          >
            {'<ScatterChart />'}
          </ReactAIRenderer>
        </div>
        <div style={{ padding: '15px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
          <h4 style={{ marginTop: 0 }}>方式2: 函数形式</h4>
          <ReactAIRenderer 
            components={customComponents} 
            componentHandlers={allComponentHandlers}
          >
            {'<LineChart />'}
          </ReactAIRenderer>
        </div>
        <div style={{ padding: '15px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
          <h4 style={{ marginTop: 0 }}>方式3: 字符串</h4>
          <ReactAIRenderer 
            components={customComponents} 
            componentHandlers={allComponentHandlers}
          >
            {'<BarChart />'}
          </ReactAIRenderer>
        </div>
        <div style={{ padding: '15px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
          <h4 style={{ marginTop: 0 }}>方式4: React 元素</h4>
          <ReactAIRenderer 
            components={customComponents} 
            componentHandlers={allComponentHandlers}
          >
            {'<PieChart />'}
          </ReactAIRenderer>
        </div>
      </div>
    </div>
  );
};

// 渲染应用
const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);