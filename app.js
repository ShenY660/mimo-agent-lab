const cases = {
  hardware: {
    input: "我现在要做一个 ESP32 导盲杖语音助手，帮我判断需要哪些模块，并生成下一步开发计划。",
    log: [
      "1. 意图识别：用户正在构建智能硬件语音 Agent。",
      "2. 任务拆解：硬件输入、语音交互、模型推理、工具调用、反馈输出。",
      "3. 工具规划：需要 ESP32 固件、Xiaozhi 服务端、MCP 工具、天气/定位接口。",
      "4. 输出方案：先搭建最小可运行链路，再逐步接入传感器与智能家居控制。",
      "5. MiMo 价值：负责中文理解、多轮规划和语音播报内容生成。"
    ]
  },
  debug: {
    input: "我的 Docker 服务启动了，但是小智服务还是连不上，帮我分析应该检查什么。",
    log: [
      "1. 意图识别：服务器部署与网络连通性排查。",
      "2. 排查顺序：容器状态 → 端口监听 → 防火墙 → 配置文件 → 日志。",
      "3. 建议命令：docker ps、docker logs、ss -tulnp、curl 本地接口。",
      "4. 风险判断：端口开放不等于服务正常，需要确认容器内服务实际监听。",
      "5. MiMo 价值：将报错日志转化为可执行的排错步骤。"
    ]
  },
  creative: {
    input: "我需要为 AI 音乐《情绪算法》做 MV 分镜，要求有静态图提示词和视频动态提示词。",
    log: [
      "1. 意图识别：AI 创作工作流，需要结构化生成。",
      "2. 任务拆解：角色设定、场景风格、歌词节奏、镜头段落、提示词模板。",
      "3. 输出格式：镜头编号、歌词对应、静态图提示词、动态视频提示词、时长。",
      "4. 质量控制：统一主角形象、避免抽象化、强化皮肤质感和情绪表达。",
      "5. MiMo 价值：长文本创作、提示词优化和多模态流程编排。"
    ]
  },
  mcp: {
    input: "帮我设计一个 MCP 工具调用流程，让 Agent 可以查询天气、控制设备、读取服务器状态。",
    log: [
      "1. 意图识别：设计 Agent 工具调用架构。",
      "2. 工具 Schema：weather.query、device.control、server.status、file.summarize。",
      "3. 调用流程：判断意图 → 选择工具 → 填写参数 → 执行调用 → 解释结果。",
      "4. 安全策略：高风险操作二次确认，敏感 Token 不出现在日志中。",
      "5. MiMo 价值：在多工具环境中完成中文任务规划与结果解释。"
    ]
  }
};

const userInput = document.querySelector("#userInput");
const agentLog = document.querySelector("#agentLog");
const tabs = document.querySelectorAll(".tab");

function setCase(name) {
  tabs.forEach(t => t.classList.toggle("active", t.dataset.case === name));
  userInput.value = cases[name].input;
  agentLog.textContent = cases[name].log.join("\n");
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => setCase(tab.dataset.case));
});

document.querySelector("#runDemo").addEventListener("click", () => {
  const active = document.querySelector(".tab.active").dataset.case;
  const lines = cases[active].log;
  agentLog.textContent = "正在模拟 Agent 推理...\n";
  let i = 0;
  const timer = setInterval(() => {
    agentLog.textContent += "\n" + lines[i];
    i++;
    if (i >= lines.length) clearInterval(timer);
  }, 260);
});

const summary = "我正在构建一个面向 AI Agent、智能硬件和中文创作工作流的综合项目，计划将 Xiaomi MiMo API 用于中文语音理解、多轮任务规划、MCP 工具调用、ESP32 / Xiaozhi 智能硬件交互、代码生成调试和内容生产。项目会通过 GitHub Pages、技术文档和演示视频持续输出可验证成果。";

document.querySelector("#copySummary").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(summary);
    document.querySelector("#copyHint").textContent = "已复制，可粘贴到申请表。";
  } catch {
    document.querySelector("#copyHint").textContent = "复制失败，请手动复制页面中的摘要。";
  }
});

setCase("hardware");
