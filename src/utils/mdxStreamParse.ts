export interface ComponentData {
    type: "text" | "component";
    value: string;
    props?: Record<string, any>;
    children?: ComponentData[] | string;
    selfClosing?: boolean;  // 添加自闭合标记
}

interface ParserState {
    position: number;
    stack: ComponentData[];
    currentComponent?: ComponentData;
    buffer: string;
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
        let state: ParserState = {
            position: 0,
            stack: [],
            buffer: ''
        };

        const result: ComponentData[] = [];
        let i = state.position;
        while (i < input.length) {
            let char = input[i];
            if (char === '<') {
                // Handle closing tags
                if (input[i + 1] === '/') {
                    const closeTagEnd = input.indexOf('>', i);
                    if (closeTagEnd === -1) {
                        state.buffer += input.slice(i);
                        break;
                    }

                    const tagName = input.slice(i + 2, closeTagEnd);
                    
                    // 检查组件是否已注册
                    const isRegistered = this.isComponentRegistered(tagName);

                    // 如果组件未注册，则作为文本处理
                    if (!isRegistered) {
                        state.buffer += input.slice(i, closeTagEnd + 1);
                        i = closeTagEnd + 1;
                        continue;
                    }

                    if (/^[A-Z][A-Za-z0-9]*$/.test(tagName)) {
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
                        state.stack.pop();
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

                    // 如果组件未注册，将整个标签作为文本处理
                    if (!isRegistered) {
                        state.buffer += input[i];
                        i++;
                        continue;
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
                    const component: ComponentData = {
                        type: "component",
                        value: componentName,
                        props,
                        selfClosing // 使用实际解析出的标签形式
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

        state.position = i;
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
        let bracketCount = 0;
        let selfClosing = false;

        // 跳过组件名
        while (i < input.length && input[i] !== ' ' && input[i] !== '>') i++;

        while (i < input.length) {
            const char = input[i];

            if (char === '"' || char === "'") {
                if (!inQuote) {
                    inQuote = true;
                    quoteChar = char;
                } else if (char === quoteChar && bracketCount === 0) {
                    inQuote = false;
                }
            } else if (char === '{' && !inQuote) {
                bracketCount++;
            } else if (char === '}' && !inQuote) {
                bracketCount--;
            } else if (char === '/' && input[i + 1] === '>' && !inQuote && bracketCount === 0) {
                selfClosing = true;
                return { props, endIndex: i + 2, selfClosing };
            } else if (char === '>' && !inQuote && bracketCount === 0) {
                return { props, endIndex: i + 1, selfClosing };
            }

            if (char === '=' && !inQuote && bracketCount === 0) {
                let propName = '';
                let j = i - 1;
                while (j >= 0 && /[\w-]/.test(input[j])) {
                    propName = input[j] + propName;
                    j--;
                }

                let value = '';
                j = i + 1;

                if (input[j] === '{') {
                    // 处理 JSON 值
                    let startBracket = j;
                    bracketCount = 1;
                    j++;
                    while (j < input.length && bracketCount > 0) {
                        if (input[j] === '{') bracketCount++;
                        if (input[j] === '}') bracketCount--;
                        j++;
                    }
                    value = input.slice(startBracket + 1, j - 1);

                    try {
                        // 处理属性值中的模板字符串
                        value = value.replace(/`([^`]*)`/g, (match, p1) => {
                            return JSON.stringify(p1);
                        });

                        // 处理可能的对象字面量
                        if (value.trim().startsWith('{')) {
                            props[propName] = JSON.parse(value);
                        } else {
                            // 处理其他 JSON 值
                            try {
                                props[propName] = JSON.parse(value);
                            } catch {
                                // 如果不是有效的 JSON，保持原值
                                props[propName] = value;
                            }
                        }
                    } catch (e) {
                        console.warn(`Failed to parse prop value for ${propName}:`, value);
                        props[propName] = value;
                    }
                    i = j;
                    continue;
                } else if (input[j] === '"' || input[j] === "'") {
                    // 处理字符串值
                    const quote = input[j];
                    j++;
                    while (j < input.length && input[j] !== quote) {
                        value += input[j];
                        j++;
                    }
                    props[propName] = value;
                    i = j + 1;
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
