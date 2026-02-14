// 导入 SSR polyfill 以确保 SSR 兼容性
import './utils/ssrPolyfill';

export type { 
  ComponentData, 
  ComponentHandler, 
  EnhancedComponentConfig,
  ComponentValue,
  ParserState, 
  ParseResult,
  ReactMarkdownProps,
  ReactAIRendererProps
} from './types';

export type { ThinkProps } from './components/Think';
export type { ToolCallProps } from './components/ToolCall';
export type { MdxLayoutProps } from './components/MdxLayout';

// 导出 MDXStreamingParser 类
export { MDXStreamingParser } from './utils/mdxStreamParse';

// 默认导出
import ReactAIRenderer from './ReactAIRenderer';

export default ReactAIRenderer;

// 命名导出
export { Think } from './components/Think';
export { ToolCall } from './components/ToolCall';
export { MdxLayout } from './components/MdxLayout';