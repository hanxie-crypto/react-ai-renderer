import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import { babel } from '@rollup/plugin-babel';
import { defineConfig } from 'rollup';
import json from '@rollup/plugin-json';

export default defineConfig({
  input: {
    example: 'examples/example.tsx',
    'streaming-example': 'examples/streaming-example.tsx'
  },
  output: [
    { 
      dir: 'examples/dist', 
      format: 'es', 
      name: 'ExampleApp', 
      sourcemap: true, 
      inlineDynamicImports: false,
      entryFileNames: '[name].js'
    },
  ],
  plugins: [
    resolve({
      browser: true,
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
    }),
    commonjs({
      // 添加这个配置来处理 process 对象
      define: {
        'process.env.NODE_ENV': JSON.stringify('production')
      }
    }),
    json(), // 添加 JSON 插件
    typescript({ tsconfig: './examples/tsconfig.json' }),
    babel({
      babelHelpers: 'bundled',
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
      presets: [
        ['@babel/preset-react', { runtime: 'automatic' }]
      ],
      exclude: 'node_modules/**'
    })
  ],
  // 不将任何依赖标记为外部，以便将所有依赖打包到示例中
  external: [],
  // 忽略特定的循环依赖警告
  onwarn: (warning, warn) => {
    // 忽略 d3 相关的循环依赖警告
    if (warning.code === 'CIRCULAR_DEPENDENCY' && warning.message.includes('d3-')) {
      return;
    }
    // 对于其他警告，使用默认处理
    warn(warning);
  }
});