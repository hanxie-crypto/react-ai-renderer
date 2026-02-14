import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import dts from 'rollup-plugin-dts';
import { babel } from '@rollup/plugin-babel';
import json from '@rollup/plugin-json';
import inject from '@rollup/plugin-inject';
import strip from '@rollup/plugin-strip';
import pkg from './package.json' with { type: 'json' };


const externalDependencies = [
  '@mdx-js/mdx',
  'remark-math',
  'remark-breaks',
  'rehype-raw',
  'remark-gfm',
  'rehype-katex',
  'rehype-highlight',
  'react',
  'react-dom',
  'react/jsx-runtime',
  'mermaid',
  /^mermaid\/.+/,
  'katex',
  /^katex\/.+/
];

// 判断是否为开发模式
// 从命令行参数获取 NODE_ENV，如果没有设置则默认为开发模式
const isDev = process.env.NODE_ENV !== 'production';

export default [
  // 构建 JavaScript 包
  {
    input: 'src/index.ts',
    output: [
      { 
        file: 'dist/index.cjs',
        format: 'cjs', 
        sourcemap: isDev,
        exports: 'named',
        inlineDynamicImports: true
      },
      { 
        file: 'dist/index.js', 
        format: 'es', 
        sourcemap: isDev,
        exports: 'named',
        inlineDynamicImports: true
      },
    ],
    plugins: [
      resolve({
        browser: true,
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        preferBuiltins: false
      }),
      commonjs({
        // 确保 React 正确处理
        include: 'node_modules/**'
      }),
      inject({
        process: 'process/browser',
        preventAssignment: true,
        include: ['node_modules/**/*.js', 'node_modules/**/*.mjs']
      }),
      json(), // 添加 JSON 插件
      typescript({ 
        tsconfig: './tsconfig.json',
        sourceMap: isDev,
        // 开发模式下生成声明文件以便调试
        declaration: false, // 让 dts 插件单独处理类型定义
      }),
      babel({
        babelHelpers: 'bundled',
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        presets: [
          ['@babel/preset-react', { runtime: 'automatic' }]
        ],
        exclude: 'node_modules/**'
      }),
      ...(!isDev ? [strip({
        include: ['**/*.js', '**/*.ts', '**/*.jsx', '**/*.tsx'],
        functions: ['console.log', 'console.info', 'console.debug', 'console.warn']
      })] : [])
    ],
    external: id => {
      // 检查是否是外部依赖
      return externalDependencies.some(dep => {
        if (typeof dep === 'string') {
          return id === dep || id.startsWith(`${dep}/`);
        } else if (dep instanceof RegExp) {
          return dep.test(id);
        }
        return false;
      });
    }
  },
  // 构建类型定义文件
  {
    input: 'src/index.ts',
    output: [{ file: pkg.types, format: 'es' }],
    plugins: [dts({
      respectExternal: true,
      compilerOptions: {
        skipLibCheck: true
      }
    })],
    external: id => {
      // 检查是否是外部依赖
      return externalDependencies.some(dep => {
        if (typeof dep === 'string') {
          return id === dep || id.startsWith(`${dep}/`);
        } else if (dep instanceof RegExp) {
          return dep.test(id);
        }
        return false;
      });
    },
  },
];