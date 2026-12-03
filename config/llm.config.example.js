/**
 * 大模型配置模板
 *
 * 用法：复制成 llm.config.js，填上自己的 key。
 *   cp config/llm.config.example.js config/llm.config.js
 *
 * 不填也能跑：页面会自动降级到本地判定器。
 */

window.LLM_CONFIG = {
  // 任何 OpenAI 兼容的 chat/completions 接口
  endpoint: 'https://api.minimax.cn/v1/chat/completions',
  apiKey: '',
  model: 'MiniMax-M3',
};
