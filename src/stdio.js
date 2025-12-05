#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import dotenv from 'dotenv';

import { initDB } from './db/connection.js';
import { registerResources } from './resources/index.js';
import { registerTools } from './tools/index.js';
import { registerPrompts } from './prompts/index.js';

// 加载环境变量
dotenv.config();

// 创建MCP服务器
const server = new McpServer(
  {
    name: 'mysql-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      resources: {},
      tools: {},
      prompts: {},
    },
  }
);

// 注册资源、工具和提示
registerResources(server);
registerTools(server);
registerPrompts(server);

async function main() {
  try {
    // 初始化数据库连接
    await initDB();
    console.error('数据库连接已建立');

    // 使用stdio传输
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('MCP服务器已启动 (stdio)');
  } catch (error) {
    console.error('启动服务器时出错:', error);
    process.exit(1);
  }
}

main();