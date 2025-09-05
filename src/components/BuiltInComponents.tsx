import React from 'react';
import CodeHighlight from './CodeHighlight';
import { Think } from './Think';
// import { ToolCall } from './ToolCall';

// 视频组件
const VideoComponent = ({ node, ...props }: any) => {
    let videoNode: any = { props: {} };
    try {
        props.children.map((item: any) => {
            if (item.props && item.type === 'source') {
                videoNode = item;
            }
        })
    } catch (e) {
    }
    return <video controls {...props}>
        <source src={videoNode.props.src || ''} type={videoNode.props.type || 'video/mp4'} />
        你的浏览器不支持video标签
    </video>
};

// 音频组件
const AudioComponent = ({ node, ...props }: any) => {
    let audioNode: any = { props: {} };
    try {
        props.children.map((item: any) => {
            if (item.props && item.type === 'source') {
                audioNode = item;
            }
        });
    } catch (e) {
        console.error('Error processing audio children:', e);
    }

    return (
        <audio controls {...props}>
            <source src={audioNode.props.src || ''} type={audioNode.props.type || 'audio/mpeg'} />
            你的浏览器不支持 audio 标签
        </audio>
    );
};

// 代码组件
const CodeComponent = (props: any) => {
    const { children, className, node, ...rest } = props;
    const match = /language-(\w+)/.exec(className || "");
    const a = String(children).replace(/\n$/, '');
    const extractText = (children: React.ReactNode): string => {
        return React.Children.toArray(children).reduce((acc: string, child: any) => {
            if (typeof child === 'string') {
                return acc + child;
            } else if (React.isValidElement(child) && child.props && (child.props as { children?: React.ReactNode }).children) {
                return acc + extractText((child.props as { children: React.ReactNode }).children);
            }
            return acc;
        }, '');
    };
    const content = extractText(children);
    
    // 增强语言检测逻辑，检查内容中是否包含mermaid特征
    let language = match ? match[1] : "txt";
    
    // 如果内容包含mermaid特征且语言未正确识别，则强制设置为mermaid
    if (!match || match[1] !== "mermaid") {
        const trimmedContent = content.trim();
        if (trimmedContent.startsWith('graph') || 
            trimmedContent.startsWith('flowchart') || 
            trimmedContent.startsWith('sequenceDiagram') || 
            trimmedContent.startsWith('gantt') ||
            trimmedContent.startsWith('classDiagram') || 
            trimmedContent.startsWith('stateDiagram') ||
            trimmedContent.startsWith('pie') || 
            trimmedContent.startsWith('erDiagram') ||
            trimmedContent.startsWith('journey') || 
            trimmedContent.startsWith('requirementDiagram') ||
            trimmedContent.startsWith('gitGraph')) {
            language = "mermaid";
        }
    }
    
    return language !== "txt" ? (
        <CodeHighlight
            {...rest}
            language={language}
            textContent={content}
        >
            {content}
        </CodeHighlight >
    ) : (
        <code className={className} {...props}>
            {content}
        </code>
    );
};

// 段落组件
const PComponent = (pProps: any) => <p {...pProps} dir="auto" />;

// 链接组件
const AComponent = (aProps: any) => {
    const href = aProps.href || "";
    const isInternal = /^\/#/i.test(href);
    const target = isInternal ? "_self" : aProps.target ?? "_blank";
    
   
    // 合并原有属性和新样式
    return (
        <a 
            {...aProps} 
            target={target}
            style={{
                ...aProps.style,
            }}
        />
    );
};

// Pre 组件
const PreComponent = (props: any) => <div {...props} />;

export const BuiltInComponents = {
    _THINK: Think,
    // _TOOL_CALL: ToolCall,
    pre: PreComponent,
    code: CodeComponent,
    p: PComponent,
    a: AComponent,
    video: VideoComponent,
    audio: AudioComponent
};