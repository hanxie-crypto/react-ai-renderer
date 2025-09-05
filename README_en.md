# React AI Renderer - Revolutionary Renderer for AI Applications

中文 | [English](./README_en.md)

> A revolutionary React renderer designed specifically for AI applications that completely transforms the interaction between AI and frontend. Supports streaming JSX/XML rendering, custom components, lifecycle hooks, turning AI output directly into interactive UI.
> 
<p align="center">
  <img src="./examples/demo-assets/react-ai-renderer.gif" alt="React AI Renderer Demo" width="800" />
</p>
<p align="center"><em>React AI Renderer - Seamless transformation from AI output to interactive UI</em></p>

## 🚀 Project Vision

With the explosive growth of AI applications today, chatbot-based interaction has become mainstream. However, traditional text-based output methods are far from meeting the visual rendering needs of modern AI applications. React AI Renderer provides the perfect solution:

### Pain Points of Traditional Approaches

1. **Waiting Problem**: LLMs output in a streaming fashion, but JSON must wait for the stream to complete before being fully delivered to the frontend for rendering
2. **High Construction Cost**: Building JSON and defining rendering conventions is costly and error-prone
3. **Lack of Lifecycle Management**: Unable to trigger actions after rendering, traditional Markdown renderers cannot meet complex interaction requirements

### React AI Renderer Solution

React AI Renderer completely solves these problems, allowing AI to directly output standard JSX/XML syntax sugar, which is then rendered in real-time by the frontend into interactive UI, while supporting complete lifecycle management.

## 🌟 Core Features

### ✅ Seamless React Markdown Compatibility
Simply change the import name from `react-markdown` to `react-ai-renderer` to inherit existing capabilities without perception, zero-cost migration.

### ✅ Custom Component Rendering
Supports rendering based on existing frontend UI, infinitely elevating product experience limits, reusing existing visual themes.

### ✅ True Streaming Rendering
Dynamic tokens correspond to dynamic parsing, no need to wait for model output completion like JSON format to see visual effects.

### ✅ Component Lifecycle Hooks
After a single component renders, the next event can be triggered, easily achieving complex interaction effects like file list + file content split view.

### ✅ Rich Built-in Components
- **AI Reasoning Display**: Built-in Think component to showcase AI thinking process
- **Code Highlighting**: Supports code highlighting for multiple programming languages
- **Mathematical Formulas**: Renders mathematical formulas using KaTeX
- **Mermaid Charts**: Supports flowcharts, sequence diagrams, etc. (optional feature)

## 📊 Architecture Design

### System Architecture

```mermaid
graph TD
    A[AI Model] -->|Streaming Output| B[React AI Renderer]
    B -->|Parse JSX/XML| C[MDX Streaming Parser]
    C -->|Component Data| D[Component Renderer]
    D -->|Render Components| E[Custom UI Components]
    D -->|Lifecycle Hooks| F[Event Triggers]
    E --> G[Interactive UI]
    F --> H[Next Actions]
```

### Workflow

1. AI model streams JSX/XML formatted content
2. React AI Renderer receives and parses content in real-time
3. MDX Streaming Parser dynamically parses component data
4. Component Renderer renders custom UI components
5. Lifecycle hooks trigger subsequent actions

## 📦 Installation and Usage

```bash
npm install react-ai-renderer
```

Or using yarn:

```bash
yarn add react-ai-renderer
```

### Optional Dependencies

This library supports rendering Mermaid charts, but requires installing additional dependencies:

```bash
npm install mermaid
```

If mermaid is not installed, charts will not render, but it will not affect other features.

## 🎯 Quick Start

### Basic Usage

```tsx
import ReactAIRenderer from 'react-ai-renderer';

const content = `
# Welcome to React AI Renderer

This is **bold** text and *italic* text.

\`\`\`javascript
console.log('Hello World');
\`\`\`
`;

function App() {
  return <ReactAIRenderer>{content}</ReactAIRenderer>;
}
```

### AI Streaming Output Rendering

```tsx
import ReactAIRenderer from 'react-ai-renderer';

// Simulate AI streaming output content
const aiContent = `
Analyzing user requirements...

<Table>
  <TableHeader>
    <TableCell header>Product Name</TableCell>
    <TableCell header>Price</TableCell>
    <TableCell header>Inventory</TableCell>
  </TableHeader>
  <TableRow>
    <TableCell>iPhone 15</TableCell>
    <TableCell>¥5999</TableCell>
    <TableCell>50</TableCell>
  </TableRow>
</Table>
`;

function App() {
  return <ReactAIRenderer>{aiContent}</ReactAIRenderer>;
}
```

### Custom Components and Lifecycle

```tsx
import ReactAIRenderer from 'react-ai-renderer';

// Custom button component
const Button = ({ onClick, children, style }) => (
  <button 
    onClick={onClick} 
    style={{ 
      backgroundColor: 'blue', 
      color: 'white',
      padding: '8px 16px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      ...style
    }}
  >
    {children}
  </button>
);

// Component lifecycle hooks
const componentHandlers = [
  {
    name: 'Button',
    component: Button,
    selfClosing: false,
    onRender: (item, scope) => {
      console.log('Button component rendered');
      // Can trigger next action here
      // For example: update state, send request, etc.
    }
  }
];

const content = `
<Button onClick={() => alert('Button clicked')}>Click Me</Button>
`;

function App() {
  return (
    <ReactAIRenderer 
      components={{ Button }} 
      componentHandlers={componentHandlers}
    >
      {content}
    </ReactAIRenderer>
  );
}
```

## 🛠️ API Reference

### ReactAIRenderer Component

Main rendering component, fully compatible with ReactMarkdown API.

Props:
- `content`: Markdown/MDX content string
- `scope`: Scope object passed to MDX
- `components`: Custom component mapping
- `componentHandlers`: Component handler array (supports lifecycle hooks)
- `children`: Child elements as content (alternative to content)

### Component Lifecycle Hooks

Component lifecycle hooks can be added through the `componentHandlers` property:

```tsx
const componentHandlers = [
  {
    name: 'MyComponent',
    component: MyComponent,
    selfClosing: false,
    onRender: (item, scope) => {
      // Callback after component rendering
      console.log('Component rendered:', item);
    }
  }
];
```

## ⚡ Performance Advantages

### Real-time Rendering
- Streaming parsing without waiting for complete content
- Dynamic component rendering for enhanced user experience
- Memory optimization to avoid redundant rendering

### Compatibility Assurance
- Fully compatible with React 16.8+
- TypeScript type safety support
- No dependency conflicts, easy integration

## 💡 Application Scenarios

### 1. AI Assistant Applications
Let AI assistants directly output interactive UI, enhancing user experience

### 2. Code Generation Tools
AI-generated code can be directly rendered as interactive components

### 3. Data Analysis Reports
AI analysis results can be directly rendered as charts and tables

### 4. Education and Training Systems
AI-generated teaching content can be directly rendered as interactive courseware

### 5. Smart Document Systems
AI-generated documents can be directly rendered as rich interactive pages

### 6. Low-code Platforms
AI-assisted interface generation, directly rendered as usable components

### 7. Automated Operations
AI analysis results can be directly rendered as operational interfaces

## 📖 Example Execution

Run examples:

```bash
npm run example
```

Then visit http://localhost:3000 in your browser

## 🧪 Testing

```bash
npm test
```

## 🚀 Advanced Features

### Streaming Rendering Optimization
React AI Renderer uses advanced streaming parsing technology to render content in real-time as the AI model outputs, without waiting for complete output.

### Component Registration Mechanism
Supports dynamic component registration for flexible extension of custom components:

```tsx
const customComponents = {
  MyButton: ({ onClick, children }) => (
    <button onClick={onClick} className="custom-button">
      {children}
    </button>
  )
};

<ReactAIRenderer components={customComponents}>
  {content}
</ReactAIRenderer>
```

### Scope Passing
Supports passing scope variables to components for more complex data interaction:

```tsx
const scope = {
  userData: { name: "John Doe", age: 25 },
  onAction: (data) => console.log("Action triggered:", data)
};

<ReactAIRenderer scope={scope}>
  {content}
</ReactAIRenderer>
```

## ❓ Frequently Asked Questions

### Q: What's the difference between React AI Renderer and react-markdown?
A: React AI Renderer is fully compatible with react-markdown, but adds advanced features like JSX/XML component support, streaming rendering, and lifecycle hooks.

### Q: How are unregistered components handled?
A: Unregistered components are automatically converted to their text representation form, preventing page crashes.

### Q: Does it support server-side rendering?
A: Yes, React AI Renderer supports server-side rendering and can be used with frameworks like Next.js.

### Q: How to optimize performance?
A: It's recommended to use component lifecycle hooks appropriately and avoid performing time-consuming operations during rendering.

## 📄 License

MIT