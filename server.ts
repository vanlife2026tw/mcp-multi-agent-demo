// server.ts - 標準 MCP Server 實作
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// 1. 初始化 MCP Server
const server = new Server(
  { name: "metrics-mcp-server", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// 2. 註冊可用的 Tools 清單
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "query_system_status",
        description: "取得當前系統伺服器的效能指標與記憶體使用量",
        inputSchema: {
          type: "object",
          properties: {
            serverId: { type: "string", description: "伺服器唯一識別碼" },
          },
          required: ["serverId"],
        },
      },
    ],
  };
});

// 3. 處理 Tool 呼叫邏輯
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "query_system_status") {
    const serverId = String(request.params.arguments?.serverId ?? "unknown");
    
    // 模擬真實資料查詢
    const mockData = {
      serverId,
      cpuUsage: "34.2%",
      memoryUsage: "8.1 GB / 16 GB",
      status: "HEALTHY",
      timestamp: new Date().toISOString(),
    };

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(mockData, null, 2),
        },
      ],
    };
  }

  throw new Error(`未知的工具名稱: ${request.params.name}`);
});

// 4. 啟動 Stdio 傳輸通道
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP Metrics Server 已經成功啟動於 Stdio 通道！");
}

main().catch((err) => {
  console.error("Server 啟動失敗:", err);
  process.exit(1);
});
