const THINK_BEGIN_TAG = '<think>';
const THINK_END_TAG = '</think>';

const CUSTOMER_THINK_COMPONENT_DISPLAY = '_THINK';

export function fixMDXContent(content: string) {
    // 替换中文括号为英文括号
    return content
        .replace(/\\\[/g, '$$').replace(/\\\]/g, '$$')
        // 确保LaTeX公式正确转义
        .replace(/\\\(/g, '$').replace(/\\\)/g, '$');
}

export function generateRandomName(length: number = 6): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

export function remarkThinkUpdate(content: string) {
    let thinkContent = '';
    let resultContent = ''
    let thinkBeginIndex = content.indexOf(THINK_BEGIN_TAG);
    let thinkEndIndex = content.lastIndexOf(THINK_END_TAG);
    if (thinkBeginIndex !== -1 && thinkEndIndex === -1) { // 有开始，无结束
        thinkContent = content.slice(THINK_BEGIN_TAG.length);
        thinkContent = `<${CUSTOMER_THINK_COMPONENT_DISPLAY}  content="${encodeURIComponent(thinkContent)}" />`
    } else if (thinkBeginIndex !== -1 && thinkEndIndex !== -1) { // 有开始，有结束
        let anotherEndIndex = content.indexOf(THINK_END_TAG);
        if (anotherEndIndex !== thinkEndIndex) {
            thinkContent = content.slice(THINK_BEGIN_TAG.length, anotherEndIndex);
            resultContent = content.slice(thinkEndIndex + THINK_END_TAG.length);
            thinkContent = `<${CUSTOMER_THINK_COMPONENT_DISPLAY}  content="${encodeURIComponent(thinkContent)}" />`;
        } else {
            thinkContent = content.slice(THINK_BEGIN_TAG.length, thinkEndIndex);
            thinkContent = `<${CUSTOMER_THINK_COMPONENT_DISPLAY}  content="${encodeURIComponent(thinkContent)}" />`;
            resultContent = content.slice(thinkEndIndex + THINK_END_TAG.length);
        }
    } else if (thinkBeginIndex == -1) {
        resultContent = content;
    }
    return { thinkContent, resultContent };
}

/**
 * 转义流式内容中的特殊字符，防止MDX解析错误
 * @param content 需要转义的内容
 * @returns 转义后的内容
 */
export function escapeContentForStream(content: string): string {
    if (typeof content !== 'string') return content;

    // 匹配代码块的正则表达式
    const codeBlockRegex = /(```[\s\S]*?```|`[^`]*`)/g;

    // 分割内容为代码块和非代码块部分
    const parts = content.split(codeBlockRegex);

    // 对非代码块部分进行转义，保留代码块部分不变
    return parts.map((part, index) => {
        // 奇数索引为代码块部分（根据split的特性）
        if (index % 2 === 1) {
            return part; // 代码块部分不转义
        }
        // 偶数索引为非代码块部分，进行转义
        return part
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;')
            .replace(/{/g, '&#123;')
            .replace(/}/g, '&#125;');
    }).join('');
}

/**
 * 反转义流式内容中的特殊字符，恢复原始内容
 * @param content 需要反转义的内容
 * @returns 反转义后的内容
 */
/**
 * 保护内容中的特殊语法，防止在处理过程中被转义
 * 目前支持：
 * - 数学公式中的反斜杠保护
 * @param content 原始内容
 * @returns 处理后的内容
 */
export function protectSpecialSyntax(content: string): string {
    if (typeof content !== 'string') return content;

    
    return content;
}

export function unescapeContentFromStream(content: string): string {
    if (typeof content !== 'string') return content;
    return content
        .replace(/&#125;/g, '}')
        .replace(/&#123;/g, '{')
        .replace(/&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&gt;/g, '>')
        .replace(/&lt;/g, '<')
        .replace(/&amp;/g, '&');
}