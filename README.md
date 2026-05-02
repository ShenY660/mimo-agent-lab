# MiMo Agent Lab

**MiMo Agent Lab** 是一个用于申请 Xiaomi MiMo Orbit 创作者激励计划的 GitHub 项目模板。  
它比单纯的个人介绍页更像“真实技术项目”：包含在线展示页、交互演示、项目计划、架构说明、申请文案和示例代码。

> 重要说明：本项目不能保证一定获得最高额度。申请结果由官方审核决定。请基于你的真实项目补充截图、代码、Demo 和证明材料，不要虚构经历。

## 项目定位

本项目用于展示：

- AI Agent 中文任务规划
- ESP32 / Xiaozhi 智能硬件语音交互
- MCP 工具调用
- Docker / Python / 服务器部署调试
- AI 音乐 MV、公益海报、论文、实验报告等创作者工作流
- Xiaomi MiMo API 的真实高频使用计划

## 在线页面

上传到 GitHub 后，建议开启 GitHub Pages：

```text
Settings → Pages → Deploy from a branch → main / root
```

生成链接后，把链接填到 MiMo 申请表的“GitHub 项目链接或产品在线演示地址”。

## 推荐仓库名

```text
mimo-agent-lab
```

或：

```text
ai-agent-smart-hardware-lab
```

## 文件结构

```text
mimo-agent-lab/
├── index.html
├── styles.css
├── app.js
├── README.md
├── assets/
│   └── architecture.svg
├── docs/
│   ├── application-answer.md
│   ├── architecture.md
│   ├── evidence-checklist.md
│   └── project-plan.md
└── examples/
    ├── mimo_agent_workflow.py
    ├── mcp_tools_schema.json
    └── prompt_templates.md
```

## 如何让申请更像“高额度项目”

请在提交前补充真实内容：

- [ ] 把页面里的 GitHub 链接改成你的仓库链接
- [ ] 在 README 里补充你的身份介绍
- [ ] 上传 VS Code 代码截图
- [ ] 上传 Docker / 服务器运行截图
- [ ] 上传 Xiaozhi / ESP32 工程截图
- [ ] 上传 AI 创作作品截图，如 MV 分镜、公益海报、论文辅助、实验报告等
- [ ] 如果有 Demo 视频，放到 B 站、网盘或 GitHub Release，再贴链接
- [ ] 如果有真实代码，把 `examples/` 里的示例替换成你的实际代码

## 申请表 04 字段建议

直接查看：

```text
docs/application-answer.md
```

## 项目摘要

我正在构建一个面向 AI Agent、智能硬件和中文创作工作流的综合项目，计划将 Xiaomi MiMo API 用于中文语音理解、多轮任务规划、MCP 工具调用、ESP32 / Xiaozhi 智能硬件交互、代码生成调试和内容生产。项目会通过 GitHub Pages、技术文档和演示视频持续输出可验证成果。
