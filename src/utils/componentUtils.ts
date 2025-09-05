import React from 'react';

// 使用 WeakMap 作为缓存，避免重复检测相同组件类型
const componentDetectionCache = new WeakMap<React.ComponentType<any>, boolean>();

/**
 * 检测组件是否为自闭合组件
 * 通过检查组件是否接受 children 属性来判断
 * @param component - 要检测的 React 组件
 * @returns boolean - true 表示自闭合组件（不支持 children），false 表示非自闭合组件（支持 children）
 */
export function isSelfClosingComponent(component: React.ComponentType<any>): boolean {
  // 首先检查缓存
  if (componentDetectionCache.has(component)) {
    return componentDetectionCache.get(component)!;
  }

  try {
    // 对于函数组件，使用更可靠的方法检测
    if (typeof component === 'function') {
      // 优先检查组件的 propTypes（如果存在）
      if ('propTypes' in component && (component as any).propTypes) {
        const propTypes = (component as any).propTypes;
        const hasChildrenPropType = 'children' in propTypes;
        const result = !hasChildrenPropType;
        componentDetectionCache.set(component, result);
        return result as boolean;
      }

      // 检查组件的 defaultProps（如果存在）
      if ('defaultProps' in component && (component as any).defaultProps) {
        const defaultProps = (component as any).defaultProps;
        // 如果 defaultProps 中包含 children，则组件支持 children
        if ('children' in defaultProps) {
          componentDetectionCache.set(component, false);
          return false as boolean;
        }
      }

      // 检查函数签名（如果可用）
      const componentString = component.toString();
      
      // 移除注释和多余空格
      const cleanString = componentString.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').trim();
      
      // 检查是否显式接受 children 参数
      const hasChildrenDestructuring = /\(\s*\{[^}]*\bchildren\b[^}]*\}/.test(cleanString);

      // 如果组件参数中明确包含 children，则认为是非自闭合组件
      if (hasChildrenDestructuring) {
        componentDetectionCache.set(component, false);
        return false;
      } else {
        componentDetectionCache.set(component, true);
        return true as boolean;
      }
    }

    // 对于类组件，默认假设是非自闭合的
    const result = false;
    componentDetectionCache.set(component, result);
    return result;
  } catch (error) {
    // 如果检测过程中出现错误，默认返回 false（非自闭合）
    const result = false;
    componentDetectionCache.set(component, result);
    return result;
  }
}