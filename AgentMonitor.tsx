// AgentMonitor.tsx - 多 Agent 協作狀態監控元件
import React, { useState } from "react";

interface AgentStatus {
  id: string;
  role: "Router" | "Executor" | "Reviewer";
  currentTask: string;
  status: "idle" | "working" | "completed" | "error";
}

export const AgentMonitor: React.FC = () => {
  const [agents, setAgents] = useState<AgentStatus[]>([
    { id: "agent-1", role: "Router", currentTask: "分析使用者需求", status: "completed" },
    { id: "agent-2", role: "Executor", currentTask: "呼叫 MCP 查詢系統指標", status: "working" },
    { id: "agent-3", role: "Reviewer", currentTask: "等待結果審查", status: "idle" },
  ]);

  return (
    <div style={{ padding: "20px", background: "#0F172A", color: "#F8FAFC", borderRadius: "12px", fontFamily: "sans-serif" }}>
      <h3 style={{ borderBottom: "1px solid #334155", paddingBottom: "10px", margin: "0 0 16px 0" }}>
        🤖 多 Agent 協作狀態儀表板
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {agents.map((agent) => (
          <div 
            key={agent.id} 
            style={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "space-between", 
              padding: "12px 16px", 
              background: "#1E293B", 
              borderRadius: "8px" 
            }}
          >
            <div>
              <span style={{ fontWeight: "bold", marginRight: "8px", color: "#38BDF8" }}>
                [{agent.role}]
              </span>
              <span>{agent.currentTask}</span>
            </div>
            <span 
              style={{ 
                padding: "4px 8px", 
                borderRadius: "4px", 
                fontSize: "12px", 
                backgroundColor: 
                  agent.status === "working" ? "#CA8A04" :
                  agent.status === "completed" ? "#16A34A" : "#475569"
              }}
            >
              {agent.status.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
