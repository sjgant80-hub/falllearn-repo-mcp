#!/usr/bin/env node
// falllearn-repo-mcp · MCP stdio server wrapping falllearn-repo-sdk · MIT · AI-Native Solutions
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const server = new Server({ name: 'falllearn-repo-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });

const TOOLS = [
  {
    name: 'falllearn-repo_open_d_b',
    description: 'openDB · from falllearn-repo-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { openDB } = await import('@ai-native-solutions/falllearn-repo-sdk');
      return typeof openDB === 'function' ? await openDB(args) : { error: 'openDB not callable' };
    }
  },
  {
    name: 'falllearn-repo_db_put',
    description: 'dbPut · from falllearn-repo-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { dbPut } = await import('@ai-native-solutions/falllearn-repo-sdk');
      return typeof dbPut === 'function' ? await dbPut(args) : { error: 'dbPut not callable' };
    }
  },
  {
    name: 'falllearn-repo_db_get',
    description: 'dbGet · from falllearn-repo-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { dbGet } = await import('@ai-native-solutions/falllearn-repo-sdk');
      return typeof dbGet === 'function' ? await dbGet(args) : { error: 'dbGet not callable' };
    }
  },
  {
    name: 'falllearn-repo_db_all',
    description: 'dbAll · from falllearn-repo-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { dbAll } = await import('@ai-native-solutions/falllearn-repo-sdk');
      return typeof dbAll === 'function' ? await dbAll(args) : { error: 'dbAll not callable' };
    }
  },
  {
    name: 'falllearn-repo_mint',
    description: 'mint · from falllearn-repo-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { mint } = await import('@ai-native-solutions/falllearn-repo-sdk');
      return typeof mint === 'function' ? await mint(args) : { error: 'mint not callable' };
    }
  },
  {
    name: 'falllearn-repo_sign_text',
    description: 'signText · from falllearn-repo-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { signText } = await import('@ai-native-solutions/falllearn-repo-sdk');
      return typeof signText === 'function' ? await signText(args) : { error: 'signText not callable' };
    }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS.map(({ handler, ...rest }) => rest)
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const t = TOOLS.find(x => x.name === req.params.name);
  if (!t) throw new Error('unknown tool: ' + req.params.name);
  const result = await t.handler(req.params.arguments || {});
  return { content: [{ type: 'text', text: JSON.stringify(result) }] };
});

await server.connect(new StdioServerTransport());
console.error('falllearn-repo-mcp v1.0.0 · stdio ready');
