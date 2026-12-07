# Ep10 範例程式碼：MCP Server（TypeScript）＋ React 監控元件

本集影片「MCP 協議與多 Agent 協作架構」的完整範例程式碼。

## 檔案

- `server.ts`：標準 MCP Server（TypeScript），用官方 `@modelcontextprotocol/sdk` 建立，暴露一個 `query_system_status` 工具，回傳系統效能指標 JSON。
- `AgentMonitor.tsx`：React 多 Agent 協作狀態監控元件（靜態示意：寫死的初始狀態，未串接真實 SSE／WebSocket 事件流；要接真實事件流需自行把 `useState` 初始值換成 SSE／WebSocket 訂閱）。

## 執行方式（server.ts）

```bash
npm init -y
npm install @modelcontextprotocol/sdk@1.32.2
npm install -D typescript @types/node
npx tsc server.ts --outDir dist --target ES2022 --module NodeNext --moduleResolution NodeNext --skipLibCheck
node dist/server.js
```

Server 啟動後走 stdio 通道，可用任何 MCP Client（如 Claude Desktop）連接；也可以直接用 JSON-RPC 測試：

```bash
printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"1.0"}}}' \
  '{"jsonrpc":"2.0","method":"notifications/initialized"}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}' \
  '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"query_system_status","arguments":{"serverId":"srv-01"}}}' \
  | node dist/server.js
```

## 驗證狀態（2026-12-07）

- `server.ts`：`tsc --noEmit` 通過；上述 stdio 實測通過（initialize、tools/list、tools/call 三步皆回傳正確結果）。
- `AgentMonitor.tsx`：`tsc --noEmit` 通過（React 18 + `@types/react` 18、jsx: react-jsx）。未在瀏覽器渲染、未串接真實事件流。
- SDK 版本：`@modelcontextprotocol/sdk@1.32.2`（v1 低階 `Server` + `setRequestHandler` API）。注意官方另有 v2 拆分套件（`@modelcontextprotocol/server` 2.4.0），高階寫法改用 `McpServer.registerTool()`；本範例使用 v1 API，寫法未棄用，package.json 請鎖定 `^1.32.2`。
