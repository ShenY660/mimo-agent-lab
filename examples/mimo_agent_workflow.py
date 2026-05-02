"""
MiMo Agent Workflow Example

This is a safe demo file for a GitHub portfolio.
It does not include any real API key or private token.

Before using a real API, set your key as an environment variable:

Windows PowerShell:
    $env:MIMO_API_KEY="your_api_key"

Linux / macOS:
    export MIMO_API_KEY="your_api_key"

Do not commit API keys to GitHub.
"""

import os
from dataclasses import dataclass
from typing import Dict, List


@dataclass
class AgentTask:
    user_input: str
    intent: str
    steps: List[str]
    tool_needed: bool
    tool_name: str | None = None


class MiMoAgentPlanner:
    """A lightweight mock planner for demonstration."""

    def classify(self, user_input: str) -> AgentTask:
        text = user_input.lower()

        if "docker" in text or "报错" in text or "服务器" in text:
            return AgentTask(
                user_input=user_input,
                intent="development_debug",
                steps=[
                    "Read error log",
                    "Check running containers",
                    "Verify port and firewall",
                    "Generate next action"
                ],
                tool_needed=True,
                tool_name="server.status"
            )

        if "灯" in text or "设备" in text or "esp32" in text or "导盲杖" in text:
            return AgentTask(
                user_input=user_input,
                intent="smart_hardware",
                steps=[
                    "Understand hardware context",
                    "Check target device",
                    "Plan command",
                    "Generate voice response"
                ],
                tool_needed=True,
                tool_name="device.control"
            )

        if "分镜" in text or "提示词" in text or "mv" in text:
            return AgentTask(
                user_input=user_input,
                intent="creator_workflow",
                steps=[
                    "Analyze creative goal",
                    "Split scenes",
                    "Generate image prompts",
                    "Generate video prompts"
                ],
                tool_needed=False
            )

        return AgentTask(
            user_input=user_input,
            intent="general_reasoning",
            steps=[
                "Understand user request",
                "Break down task",
                "Generate structured answer"
            ],
            tool_needed=False
        )

    def run(self, user_input: str) -> Dict:
        task = self.classify(user_input)
        return {
            "intent": task.intent,
            "steps": task.steps,
            "tool_needed": task.tool_needed,
            "tool_name": task.tool_name,
            "note": "Replace this mock planner with Xiaomi MiMo API call in real implementation."
        }


def main() -> None:
    api_key = os.getenv("MIMO_API_KEY")
    if not api_key:
        print("MIMO_API_KEY is not set. Running in mock mode.")

    planner = MiMoAgentPlanner()

    examples = [
        "帮我检查 Docker 服务为什么连不上小智服务器。",
        "帮我设计一个 ESP32 导盲杖语音交互流程。",
        "根据歌词生成 AI 音乐 MV 分镜和提示词。"
    ]

    for item in examples:
        print("=" * 72)
        print("User:", item)
        print("Agent Plan:", planner.run(item))


if __name__ == "__main__":
    main()
