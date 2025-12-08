const fs = require('fs');
const path = require('path');

const templateFilePath = path.join(__dirname, 'AndroidManifest.template.xml');
const outputFilePath = path.join(__dirname, 'AndroidManifest.xml');
const config = require('./build.config.js');

// 非生产环境，添加网络安全配置，用于抓包
if (config.env !== 'prod') {
  console.log('当前环境：' + config.env + '，已启用网络安全配置，可进行抓包调试');
  if (fs.existsSync(templateFilePath)) {
    fs.copyFileSync(templateFilePath, outputFilePath);
  }
} else {
  console.log('当前环境：生产环境，已移除网络安全配置');
  if (fs.existsSync(outputFilePath)) {
    fs.unlinkSync(outputFilePath);
  }
}

module.exports = {
  // 其他配置项可以在这里添加
};
