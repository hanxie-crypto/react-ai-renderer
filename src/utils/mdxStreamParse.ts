export interface ComponentData {
    type: "text" | "component";
    value: string;
    props?: Record<string, any>;
    children?: ComponentData[] | string;
    selfClosing?: boolean;  // 添加自闭合标记
    isComplete?: boolean; // 标记组件是否完整（属性是否已完全解析）
}

interface ParserState {
    position: number;
    stack: ComponentData[];
    currentComponent?: ComponentData;
    buffer: string;
    pendingClosingTag?: string; // 暂存不完整的闭合标签
    pendingOpeningTag?: string; // 暂存不完整的开始标签
}

export class MDXStreamingParser {
    private registeredComponents: Set<any>;
    private messages: Map<string, ParserState>;

    constructor(components: any[]) {
        // 将组件名称存储在Set中，而不是整个组件对象
        this.registeredComponents = new Set(components.map(c => c.name));
        this.messages = new Map();
    }

    // 检查组件是否已注册
    isComponentRegistered(name: string): boolean {
        return this.registeredComponents.has(name);
    }

    parse(messageId: string, input: string): ComponentData[] {
        // 获取或创建该消息的解析状态
        let state = this.messages.get(messageId);
        if (!state) {
            state = {
                position: 0,
                stack: [],
                buffer: '',
                pendingClosingTag: undefined,
                pendingOpeningTag: undefined
            };
            this.messages.set(messageId, state);
        }

        const result: ComponentData[] = [];
        let i = state.position;
        
        // 如果有暂存的不完整闭合标签，先尝试与当前输入合并处理
        if (state.pendingClosingTag) {
            const combinedInput = state.pendingClosingTag + input;
            // 尝试在合并后的输入中查找完整的闭合标签
            const closeTagEnd = combinedInput.indexOf('>', state.pendingClosingTag.length - 1);
            if (closeTagEnd !== -1) {
                // 找到了完整的闭合标签，从合并输入中提取标签名
                const tagName = combinedInput.slice(state.pendingClosingTag.length + 1, closeTagEnd);
                const isRegistered = this.isComponentRegistered(tagName);
                const isValidFormat = /^[A-Z][A-Za-z0-9]*$/.test(tagName);
                const stackTopMatches = state.stack.length > 0 && 
                                       state.stack[state.stack.length - 1].value === tagName;
                
                if (isRegistered && isValidFormat && stackTopMatches) {
                    // 是有效的闭合标签，处理它
                    const trimmedContent = state.buffer.trim();
                    if (trimmedContent && state.stack.length > 0) {
                        const currentComponent = state.stack[state.stack.length - 1];
                        if (!currentComponent.children) {
                            currentComponent.children = [];
                        }
                        if (typeof currentComponent.children === 'string') {
                            currentComponent.children = [{
                                type: "text",
                                value: currentComponent.children
                            }];
                        }
                        (currentComponent.children as ComponentData[]).push({
                            type: "text",
                            value: trimmedContent
                        });
                    }
                    state.buffer = '';
                    const closedComponent = state.stack[state.stack.length - 1];
                    closedComponent.isComplete = true;
                    state.stack.pop();
                    // 更新输入，跳过已处理的部分
                    input = combinedInput.slice(closeTagEnd + 1);
                    i = 0;
                    state.pendingClosingTag = undefined;
                } else {
                    // 仍然不匹配，继续暂存，但将新输入合并
                    state.pendingClosingTag = combinedInput;
                    input = '';
                    i = 0;
                }
            } else {
                // 仍然不完整，继续暂存，将新输入合并
                state.pendingClosingTag = combinedInput;
                input = '';
                i = 0;
            }
        }
        
        // 如果有暂存的不完整开始标签，先尝试与当前输入合并处理
        if (state.pendingOpeningTag) {
            const combinedInput = state.pendingOpeningTag + input;
            // 尝试在合并后的输入中查找完整的开始标签（从 pendingOpeningTag 的位置开始）
            const tagMatch = combinedInput.match(/^<([A-Z][A-Za-z0-9]*)/);
            if (tagMatch) {
                const componentName = tagMatch[1];
                const isRegistered = this.isComponentRegistered(componentName);
                if (isRegistered) {
                    // 是有效的开始标签，更新输入继续处理
                    input = combinedInput;
                    i = 0;
                    state.pendingOpeningTag = undefined;
                } else {
                    // 检查是否可能是已注册组件的前缀
                    let isPotentialComponent = false;
                    for (const registeredName of this.registeredComponents) {
                        if (registeredName.startsWith(componentName) && componentName.length < registeredName.length) {
                            isPotentialComponent = true;
                            break;
                        }
                    }
                    if (isPotentialComponent) {
                        // 可能是组件的前缀，继续暂存
                        state.pendingOpeningTag = combinedInput;
                        input = '';
                        i = 0;
                    } else {
                        // 不是组件，作为文本处理
                        state.buffer += state.pendingOpeningTag;
                        state.pendingOpeningTag = undefined;
                    }
                }
            } else {
                // 检查是否可能是已注册组件的前缀
                const partialTag = combinedInput;
                let isPotentialComponent = false;
                for (const componentName of this.registeredComponents) {
                    const tagStart = partialTag.replace(/^</, '');
                    if (componentName.startsWith(tagStart) && tagStart.length < componentName.length) {
                        isPotentialComponent = true;
                        break;
                    }
                }
                if (isPotentialComponent) {
                    // 可能是组件的前缀，继续暂存
                    state.pendingOpeningTag = combinedInput;
                    input = '';
                    i = 0;
                } else {
                    // 不是组件，作为文本处理
                    state.buffer += state.pendingOpeningTag;
                    state.pendingOpeningTag = undefined;
                }
            }
        }
        
        while (i < input.length) {
            let char = input[i];
            if (char === '<') {
                // Handle closing tags
                if (input[i + 1] === '/') {
                    const closeTagEnd = input.indexOf('>', i);
                    if (closeTagEnd === -1) {
                        // 闭合标签不完整，检查是否是栈顶组件的不完整闭合标签
                        if (state.stack.length > 0) {
                            const topComponentName = state.stack[state.stack.length - 1].value;
                            const partialTag = input.slice(i + 2); // 获取 </ 后的部分
                            // 如果部分标签是栈顶组件名的前缀，说明可能是不完整的闭合标签
                            if (topComponentName.startsWith(partialTag) || partialTag.length === 0) {
                                state.pendingClosingTag = input.slice(i);
                                this.messages.set(messageId, state);
                                break;
                            }
                        }
                        // 否则，可能是其他不完整的标签，暂存起来
                        state.pendingClosingTag = input.slice(i);
                        this.messages.set(messageId, state);
                        break;
                    }

                    const tagName = input.slice(i + 2, closeTagEnd);
                    // 检查组件是否已注册且格式正确
                    const isRegistered = this.isComponentRegistered(tagName);
                    const isValidFormat = /^[A-Z][A-Za-z0-9]*$/.test(tagName);
                    
                    // 检查栈顶组件是否匹配
                    const stackTopMatches = state.stack.length > 0 && 
                                           state.stack[state.stack.length - 1].value === tagName;

                    // 只有当标签格式正确、已注册且匹配栈顶组件时，才作为闭合标签处理
                    if (isRegistered && isValidFormat && stackTopMatches) {
                        // 清除之前暂存的不完整闭合标签
                        state.pendingClosingTag = undefined;
                        
                        // Handle text content in the buffer
                        const trimmedContent = state.buffer.trim();
                        if (trimmedContent && state.stack.length > 0) {
                            const currentComponent = state.stack[state.stack.length - 1];
                            if (!currentComponent.children) {
                                currentComponent.children = [];
                            }
                            if (typeof currentComponent.children === 'string') {
                                currentComponent.children = [{
                                    type: "text",
                                    value: currentComponent.children
                                }];
                            }
                            (currentComponent.children as ComponentData[]).push({
                                type: "text",
                                value: trimmedContent
                            });
                        }
                        state.buffer = '';
                        // 当组件闭合时，标记为完整
                        const closedComponent = state.stack[state.stack.length - 1];
                        closedComponent.isComplete = true;
                        state.stack.pop();
                        i = closeTagEnd + 1;
                        continue;
                    } else {
                        // 不匹配的闭合标签，检查是否可能是栈顶组件的不完整闭合标签
                        if (state.stack.length > 0) {
                            const topComponentName = state.stack[state.stack.length - 1].value;
                            // 如果当前标签名是栈顶组件名的前缀，说明可能是流式输入中的不完整标签
                            // 暂存起来，不添加到文本内容
                            if (topComponentName.startsWith(tagName) && tagName.length < topComponentName.length) {
                                state.pendingClosingTag = input.slice(i, closeTagEnd + 1);
                                this.messages.set(messageId, state);
                                break;
                            }
                        }
                        // 否则，作为文本处理（可能是其他不相关的闭合标签）
                        state.buffer += input.slice(i, closeTagEnd + 1);
                        i = closeTagEnd + 1;
                        continue;
                    }
                }

                // Handle opening tags
                const tagMatch = input.slice(i).match(/^<([A-Z][A-Za-z0-9]*)/);
                if (tagMatch) {
                    // Handle accumulated text before the tag
                    const componentName = tagMatch[1];
                    
                    // 检查组件是否已注册
                    const isRegistered = this.isComponentRegistered(componentName);

                    // 如果组件未注册，检查是否可能是已注册组件的前缀（不完整的开始标签）
                    if (!isRegistered) {
                        // 检查是否是已注册组件的前缀
                        let isPotentialComponent = false;
                        for (const registeredName of this.registeredComponents) {
                            if (registeredName.startsWith(componentName) && componentName.length < registeredName.length) {
                                isPotentialComponent = true;
                                break;
                            }
                        }
                        
                        if (isPotentialComponent) {
                            // 可能是流式输入中的不完整开始标签，暂存起来，不添加到文本内容
                            // 查找标签的结束位置（可能是 > 或 /> 或空格）
                            const tagEndMatch = input.slice(i).match(/^<[A-Z][A-Za-z0-9]*[\s>]/);
                            if (tagEndMatch) {
                                // 找到了部分标签，暂存起来
                                const partialTagEnd = i + tagEndMatch[0].length - 1;
                                state.pendingOpeningTag = input.slice(i, partialTagEnd);
                                this.messages.set(messageId, state);
                                break;
                            } else {
                                // 标签完全不完整，暂存整个片段
                                state.pendingOpeningTag = input.slice(i);
                                this.messages.set(messageId, state);
                                break;
                            }
                        } else {
                            // 不是组件，将整个标签作为文本处理
                            state.buffer += input[i];
                            i++;
                            continue;
                        }
                    }
                    
                    const trimmedText = state.buffer.trim();
                    if (trimmedText && state.stack.length === 0) {
                        result.push({
                            type: "text",
                            value: trimmedText
                        });
                    } else if (trimmedText && state.stack.length > 0) {
                        const currentComponent = state.stack[state.stack.length - 1];
                        if (!currentComponent.children) {
                            currentComponent.children = [];
                        }
                        if (typeof currentComponent.children === 'string') {
                            currentComponent.children = [{
                                type: "text",
                                value: currentComponent.children
                            }];
                        }
                        (currentComponent.children as ComponentData[]).push({
                            type: "text",
                            value: trimmedText
                        });
                    }
                    state.buffer = '';

                    // 动态解析标签形式，不再依赖预先注册的 selfClosing 属性
                    const { props, endIndex, selfClosing } = this.parseComponentTag(input.slice(i));
                    // 检测组件是否完整：
                    // 1. 自闭合组件一定是完整的
                    // 2. 非自闭合组件：如果有 props 且不在 stack 中（已闭合），则是完整的
                    // 对于流式渲染，如果 props 为空且不是自闭合，说明组件可能还在解析中
                    const hasProps = props && Object.keys(props).length > 0;
                    const isComplete = selfClosing || hasProps;
                    
                    const component: ComponentData = {
                        type: "component",
                        value: componentName,
                        props: props || {},
                        selfClosing, // 使用实际解析出的标签形式
                        isComplete // 自闭合一定完整，非自闭合取决于是否有 props
                    };

                    if (!selfClosing) {
                        state.stack.push(component);
                        if (state.stack.length === 1) {
                            result.push(component);
                        } else {
                            const parent = state.stack[state.stack.length - 2];
                            if (!parent.children || typeof parent.children === 'string') {
                                parent.children = [];
                            }
                            (parent.children as ComponentData[]).push(component);
                        }
                    } else {
                        // 自闭合组件标记为完整
                        component.isComplete = true;
                        if (state.stack.length === 0) {
                            result.push(component);
                        } else {
                            const parent = state.stack[state.stack.length - 1];
                            if (!parent.children || typeof parent.children === 'string') {
                                parent.children = [];
                            }
                            (parent.children as ComponentData[]).push(component);
                        }
                    }

                    i += endIndex;
                    char = input[i];
                    continue;
                }
            }

            state.buffer += char;
            i++;
        }

        // Handle any remaining text in the buffer
        const finalText = state.buffer.trim();
        if (finalText && state.stack.length === 0) {
            if (finalText === '<') {
                result.push({
                    type: "text",
                    value: ''
                });
            } else {
                result.push({
                    type: "text",
                    value: finalText
                });
            }
        } else if (finalText && state.stack.length > 0) {
            const currentComponent = state.stack[state.stack.length - 1];
            if (!currentComponent.children) {
                currentComponent.children = [];
            }
            if (typeof currentComponent.children === 'string') {
                currentComponent.children = [{
                    type: "text",
                    value: currentComponent.children
                }];
            }
            (currentComponent.children as ComponentData[]).push({
                type: "text",
                value: finalText
            });
        }

        // 标记 stack 中未闭合的组件为不完整
        state.stack.forEach(component => {
            component.isComplete = false;
        });

        state.position = i;
        // 保存状态
        this.messages.set(messageId, state);
        return result;
    }


    private findComponentClose(input: string, startIndex: number): number {
        let depth = 1;
        let i = startIndex;
        let openclose = false; // 内嵌开闭标签要成对
        while (i < input.length) {
            if (input[i] === '/' && input[i + 1] === '>') {
                depth--;
                if (depth === 0) return i + 2;
                i += 2;
            } else if (input[i] === '<') {
                openclose = true;
                depth++;
                i++;
            }

            else if (input[i] === '>') {
                if (openclose) {
                    openclose = false;
                    depth--;
                }
                if (depth === 0) return i + 1;
                i++;
            } else {
                i++;
            }
        }
        return input.length;
    }

    private parseComponentTag(input: string): { props: Record<string, any>; endIndex: number; selfClosing: boolean } {
        const props: Record<string, any> = {};
        let i = 0;
        // 跳过组件名
        while (i < input.length && input[i] !== ' ' && input[i] !== '>') i++;
        
        // 使用 parsePropsCommon 方法解析属性，该方法会返回标签形式信息
        const { props: parsedProps, endIndex, selfClosing } = this.parsePropsCommon(input);
        Object.assign(props, parsedProps);

        return { props, endIndex, selfClosing };
    }
    private parsePropsCommon(input: string): { props: Record<string, any>; endIndex: number; selfClosing: boolean } {
        const props: Record<string, any> = {};
        let i = 0;
        let inQuote = false;
        let quoteChar = '';
        let bracketCount = 0;  // 花括号计数
        let squareBracketCount = 0;  // 方括号计数
        let selfClosing = false;

        // 跳过组件名
        while (i < input.length && input[i] !== ' ' && input[i] !== '>') i++;

        while (i < input.length) {
            const char = input[i];

            if (char === '"' || char === "'") {
                if (!inQuote) {
                    inQuote = true;
                    quoteChar = char;
                } else if (char === quoteChar && bracketCount === 0 && squareBracketCount === 0) {
                    inQuote = false;
                }
            } else if (char === '{' && !inQuote) {
                bracketCount++;
            } else if (char === '}' && !inQuote) {
                bracketCount--;
            } else if (char === '[' && !inQuote) {
                squareBracketCount++;
            } else if (char === ']' && !inQuote) {
                squareBracketCount--;
            } else if (char === '/' && input[i + 1] === '>' && !inQuote && bracketCount === 0 && squareBracketCount === 0) {
                selfClosing = true;
                return { props, endIndex: i + 2, selfClosing };
            } else if (char === '>' && !inQuote && bracketCount === 0 && squareBracketCount === 0) {
                return { props, endIndex: i + 1, selfClosing };
            }

            if (char === '=' && !inQuote && bracketCount === 0 && squareBracketCount === 0) {
                let propName = '';
                let j = i - 1;
                while (j >= 0 && /[\w-]/.test(input[j])) {
                    propName = input[j] + propName;
                    j--;
                }

                let value = '';
                j = i + 1;
                
                // 跳过空白字符
                while (j < input.length && /\s/.test(input[j])) j++;

                if (input[j] === '{' || input[j] === '[') {
                    // 处理 JSON 值（对象或数组）
                    const startChar = input[j];
                    let startBracket = j;
                    // 使用局部变量跟踪属性值内部的括号嵌套
                    let localBracketCount = 0;
                    let localSquareBracketCount = 0;
                    let inValueQuote = false;
                    let valueQuoteChar = '';
                    
                    if (startChar === '{') {
                        localBracketCount = 1;
                    } else {
                        localSquareBracketCount = 1;
                    }
                    j++;
                    
                    // 同时跟踪花括号和方括号的嵌套
                    while (j < input.length && (localBracketCount > 0 || localSquareBracketCount > 0)) {
                        if (input[j] === '"' || input[j] === "'") {
                            // 在字符串内，跳过整个字符串
                            if (!inValueQuote) {
                                inValueQuote = true;
                                valueQuoteChar = input[j];
                            } else if (input[j] === valueQuoteChar) {
                                // 检查是否是转义的引号
                                let escapeCount = 0;
                                let k = j - 1;
                                while (k >= 0 && input[k] === '\\') {
                                    escapeCount++;
                                    k--;
                                }
                                // 如果是偶数个反斜杠，说明引号没有被转义
                                if (escapeCount % 2 === 0) {
                                    inValueQuote = false;
                                }
                            }
                            j++;
                        } else if (input[j] === '{' && !inValueQuote) {
                            localBracketCount++;
                            j++;
                        } else if (input[j] === '}' && !inValueQuote) {
                            localBracketCount--;
                            j++;
                        } else if (input[j] === '[' && !inValueQuote) {
                            localSquareBracketCount++;
                            j++;
                        } else if (input[j] === ']' && !inValueQuote) {
                            localSquareBracketCount--;
                            j++;
                        } else {
                            j++;
                        }
                    }
                    const rawValue = input.slice(startBracket, j);
                    value = input.slice(startBracket + 1, j - 1);

                    try {
                        // 直接使用 Function 构造器来评估 JavaScript 表达式
                        // 这比手动转换 JavaScript 对象字面量为 JSON 更可靠
                        props[propName] = new Function('return ' + rawValue)();
                    } catch (e) {
                        // 如果 Function 构造器失败，尝试手动转换并解析为 JSON
                        try {
                            // 将 JavaScript 对象字面量转换为有效的 JSON
                            // 1. 将单引号字符串转换为双引号字符串
                            let jsonValue = value.replace(/'([^'\\]*(\\.[^'\\]*)*)'/g, (match) => {
                                // 将单引号内容转换为双引号，并转义内部的双引号和反斜杠
                                const inner = match.slice(1, -1)
                                    .replace(/\\/g, '\\\\')
                                    .replace(/"/g, '\\"');
                                return `"${inner}"`;
                            });
                            
                            // 2. 为对象键名添加引号（如果还没有引号）
                            // 修复：使用 \p{L} 匹配 Unicode 字母（包括中文），使用 u 标志
                            jsonValue = jsonValue.replace(/([{,]\s*)([\p{L}_$][\p{L}\p{N}_$]*)\s*:/gu, '$1"$2":');

                            // 3. 处理属性值中的模板字符串
                            jsonValue = jsonValue.replace(/`([^`]*)`/g, (match, p1) => {
                                return JSON.stringify(p1);
                            });

                            // 4. 尝试解析为 JSON
                            props[propName] = JSON.parse(jsonValue);
                        } catch (jsonError) {
                            // 如果都失败了，保持原值
                            props[propName] = value;
                        }
                    }
                    i = j;
                    continue;
                } else if (input[j] === '"' || input[j] === "'") {
                    // 处理字符串值
                    const quote = input[j];
                    j++;
                    while (j < input.length && input[j] !== quote) {
                        if (input[j] === '\\' && j + 1 < input.length) {
                            value += input[j] + input[j + 1];
                            j += 2;
                        } else {
                            value += input[j];
                            j++;
                        }
                    }
                    props[propName] = value;
                    i = j + 1;
                    continue;
                } else if (/[\w-]/.test(input[j])) {
                    // 处理布尔值或数字（无引号的值）
                    let unquotedValue = '';
                    while (j < input.length && /[\w.-]/.test(input[j])) {
                        unquotedValue += input[j];
                        j++;
                    }
                    // 尝试解析为布尔值或数字
                    if (unquotedValue === 'true') {
                        props[propName] = true;
                    } else if (unquotedValue === 'false') {
                        props[propName] = false;
                    } else if (unquotedValue === 'null' || unquotedValue === 'undefined') {
                        props[propName] = null;
                    } else if (!isNaN(Number(unquotedValue)) && unquotedValue !== '') {
                        props[propName] = Number(unquotedValue);
                    } else {
                        props[propName] = unquotedValue;
                    }
                    i = j;
                    continue;
                }
            }
            i++;
        }

        return { props, endIndex: i, selfClosing };
    }

    private parsePropsSelfClosing(content: string): Record<string, any> {
        const props: Record<string, any> = {};

        // 先找到当前标签的结束位置
        const endIndex = content.indexOf('/>');
        if (endIndex === -1) return props;

        // 只处理当前标签内的内容
        const tagContent = content.slice(0, endIndex);

        // 使用更精确的正则匹配属性
        const propRegex = /(\w+)=(?:"([^"]*)"|'([^']*)'|{([^}]*)})/g;
        let match;

        while ((match = propRegex.exec(tagContent)) !== null) {
            const propName = match[1];
            let value;

            if (match[2] !== undefined) { // 处理双引号值
                value = match[2];
            } else if (match[3] !== undefined) { // 处理单引号值
                value = match[3];
            } else if (match[4] !== undefined) { // 处理花括号值
                try {
                    value = JSON.parse(match[4]);
                } catch (e) {
                    value = match[4]; // 解析失败保留原始值
                }
            }

            props[propName] = value;
        }

        return props;
    }

    
    reset() {
        this.messages.clear();
    }
}
