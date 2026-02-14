// SSR 兼容性 polyfill
// 这个文件确保在服务端渲染时不会因为访问 document 而报错

// 在模块加载时就设置全局保护
if (typeof globalThis !== 'undefined' && globalThis.document === undefined) {
  // 为 SSR 环境创建一个模拟的 document 对象
  const mockElement = {
    innerHTML: '',
    textContent: '',
    appendChild: () => mockElement,
    removeChild: () => mockElement,
    remove: () => {},
    id: '',
    className: '',
    setAttribute: () => {},
    getAttribute: () => null,
    removeAttribute: () => {},
    querySelector: () => null,
    querySelectorAll: () => [],
  };

  // 创建模拟的 document 对象
  const mockDocument = {
    createElement: () => mockElement,
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    body: mockElement,
    head: mockElement,
    addEventListener: () => {},
    removeEventListener: () => {},
  };

  // 在 SSR 环境中提供全局的 document
  (globalThis as any).document = mockDocument;
}

// 导出一个空对象以确保这是一个模块
export {};

