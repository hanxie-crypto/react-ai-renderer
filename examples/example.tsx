import ReactDOM from 'react-dom/client';
import ReactAIRenderer from '../src/ReactAIRenderer';
import { ComponentHandler } from '../src/types';
import * as FormComponents from './components/FormComponents';
import * as TableComponents from './components/TableComponents';
import * as CardComponents from './components/CardComponents';
import * as FunQThinkComponents from './components/FunQThinkComponents';
import * as FunQDebugComponents from './components/FunQDebugComponents';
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

  // FunQThink 相关组件
  FunQThink: FunQThinkComponents.FunQThink,

  // FunQDebug 相关组件
  FunQDebug: FunQDebugComponents.FunQDebug,

  // Plan 相关组件
  PlanList: PlanComponents.PlanList,
  PlanItem: PlanComponents.PlanItem,
  TodoList: TodoComponents.TodoList,
  TodoItem: TodoComponents.TodoItem

};

const allComponentHandlers: ComponentHandler[] = [


]

// FunQThink 示例内容
const funQThinkContent = `
<FunQThink title="获取函数详情">杭州地域下名为 \`ohyee-test\` 的函数配置了以下环境变量：

- \`LD_LIBRARY_PATH\`: \`/code:/code/lib:/usr/lib:/opt/lib:/usr/local/lib\`
- \`PATH\`: \`/var/fc/lang/python3.10/bin:/usr/local/bin/apache-maven/bin:/usr/local/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/local/ruby/bin:/opt/bin:/code:/code/bin\`
- \`PYTHONPATH\`: \`/opt/python:/code\`

这些环境变量主要用于指定动态链接库路径、系统路径以及 Python 模块搜索路径，确保函数运行时能够正确加载所需的库和模块。如果您需要进一步调整或添加环境变量，请告诉我。</FunQThink>杭州地域下名为 \`ohyee-test\` 的函数配置了以下环境变量：

- \`LD_LIBRARY_PATH\`: \`/code:/code/lib:/usr/lib:/opt/lib:/usr/local/lib\`
- \`PATH\`: \`/var/fc/lang/python3.10/bin:/usr/local/bin/apache-maven/bin:/usr/local/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/local/ruby/bin:/opt/bin:/code:/code/bin\`
- \`PYTHONPATH\`: \`/opt/python:/code\`

这些环境变量主要用于指定动态链接库路径、系统路径以及 Python 模块搜索路径，确保函数运行时能够正确加载所需的库和模块。如果您需要进一步调整或添加环境变量，请告诉我。
`;

// FunQDebug 示例内容
const funQDebugContent = `
<FunQDebug type='答疑任务' />
<FunQDebug type='答疑任务' staging='理解用户问题'>用户想了解函数计算支持的运行时（runtime）有哪些。</FunQDebug>
<FunQDebug type='答疑任务' staging='规划解决方案'>根据已有的文档信息，可以直接提供函数计算支持的运行时列表。</FunQDebug>
<FunQDebug type='答疑任务' staging='按照规划实施'></FunQDebug>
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
<FunQDebug type='答疑任务' staging='总结结果' />
以上是函数计算当前支持的所有运行时环境。如果您需要更详细的说明或特定版本的信息，请查阅相关文档。
<FunQDebug type='答疑任务' staging='进一步思考'>如果用户有特定语言或框架的需求，可以进一步探讨如何在函数计算中实现。</FunQDebug>
<FunQThink>如果用户有特定语言或框架的需求，可以进一步探讨如何在函数计算中实现。</FunQThink>
`;

// 创建应用组件
const App = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>React AI Renderer 示例</h1>
      <p>一个专为 AI 应用程序设计的 React 渲染器，支持流式 Markdown 和 MDX 内容渲染。</p>

      <h2>基础 Markdown 渲染</h2>
      <ReactAIRenderer>{basicContent}</ReactAIRenderer>

      <h2>AI 推理过程展示</h2>
      <ReactAIRenderer>{aiReasoningContent}</ReactAIRenderer>

      <h2>自定义-表单组件示例</h2>
      <ReactAIRenderer components={customComponents} >{formContent}</ReactAIRenderer>

      <h2>自定义-表格组件示例</h2>
      <ReactAIRenderer components={customComponents} >{tableContent}</ReactAIRenderer>

      <h2>自定义-卡片组件示例</h2>
      <ReactAIRenderer components={customComponents} >{cardContent}</ReactAIRenderer>

      <h2>自定义-Think 组件示例</h2>
      <ReactAIRenderer components={customComponents} >{funQThinkContent}</ReactAIRenderer>

      <h2>自定义-Debug 组件示例</h2>
      <ReactAIRenderer components={customComponents} componentHandlers={allComponentHandlers}>{funQDebugContent}</ReactAIRenderer>

      <h2>图表组件示例</h2>
      <ChartExamplesSection />

      <h2>ToDo List场景</h2>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          <ReactAIRenderer components={customComponents} componentHandlers={allComponentHandlers}>{todoActionContent}</ReactAIRenderer>
        </div>
      </div>
    </div>
  );
};

// 渲染应用
const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);