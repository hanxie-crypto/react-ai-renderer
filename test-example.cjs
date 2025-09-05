const http = require('http');

// 测试示例页面是否能正常访问
const options = {
  hostname: 'localhost',
  port: 63848,
  path: '/examples/example.html',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`状态码: ${res.statusCode}`);
  
  if (res.statusCode === 200) {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      if (data.includes('React AI Renderer 示例') && data.includes('正在加载示例')) {
        console.log('示例页面访问成功，内容正常');
      } else {
        console.log('示例页面访问成功，但内容可能不完整');
      }
    });
  } else {
    console.log('示例页面访问失败');
  }
});

req.on('error', (error) => {
  console.error('请求出错:', error.message);
});

req.end();