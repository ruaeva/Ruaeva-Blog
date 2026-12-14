<template>
  <div class="chat-page">
    <!-- 头部 -->
    <header class="chat-header">
      <div class="chat-header__spacer"></div>
      <h1 class="chat-header__title">
        <span class="chat-header__dot"></span>
        Ruaeva 的 AI 助手
      </h1>
      <button
        class="chat-header__clear"
        @click="clearChat"
        title="清空所有聊天记录"
      >
        清空
      </button>
    </header>

    <!-- 聊天记录区 -->
    <main ref="scrollContainer" class="chat-main">
      <!-- 欢迎语 (无消息时显示) -->
      <div v-if="messages.length === 0" class="chat-welcome">
        <div class="chat-welcome__avatar">🤖</div>
        <p class="chat-welcome__title">有什么可以帮你的吗？</p>
        <p class="chat-welcome__sub">我是你的专属前端助手，关于 Nuxt 或 Vue 的任何问题都可以问我。</p>
      </div>

      <!-- 消息列表 -->
      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="message"
        :class="msg.role === 'user' ? 'message--user' : 'message--ai'"
      >
        <!-- 头像 -->
        <div
          class="message__avatar"
          :class="msg.role === 'user' ? 'message__avatar--user' : 'message__avatar--ai'"
        >
          {{ msg.role === 'user' ? '你' : 'AI' }}
        </div>

        <!-- 消息气泡 -->
        <div class="message__bubble" :class="msg.role === 'user' ? 'message__bubble--user' : 'message__bubble--ai'">
          <!-- 加载动画 (仅当 AI 正在思考且内容为空时显示) -->
          <div v-if="msg.role === 'assistant' && msg.content === '' && isLoading" class="typing">
            <span></span><span></span><span></span>
          </div>
          <!-- 消息内容 -->
          <template v-else>
            {{ msg.content }}
          </template>
        </div>
      </div>
    </main>

    <!-- 输入区 -->
    <footer class="chat-footer">
      <div class="chat-input">
        <textarea
          v-model="inputText"
          @keydown.enter.exact.prevent="sendMessage"
          placeholder="输入你的问题…"
          class="chat-input__field"
          rows="1"
          :disabled="isLoading"
          ref="inputRef"
        ></textarea>
        <button
          class="chat-input__send"
          :disabled="!inputText.trim() || isLoading"
          @click="sendMessage"
          title="发送"
        >
          <svg v-if="isLoading" class="spinner" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle class="spinner__track" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="spinner__arc" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="chat-input__send-icon">
            <path d="M3.4 20.4l17.6-8.4L3.4 3.6l-.01 6.53L15 12 3.39 13.87z" fill="currentColor" />
          </svg>
        </button>
      </div>
      <p class="chat-footer__hint">内容由 AI 生成，请注意甄别</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted, watch } from 'vue'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

// --- 状态定义 ---
const messages = ref<Message[]>([])
const inputText = ref('')
const isLoading = ref(false)
const scrollContainer = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLTextAreaElement | null>(null)

// --- localStorage 持久化逻辑 ---
const STORAGE_KEY = 'ruaeva_blog_chat_history'

// 1. 页面加载时读取历史记录
onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      messages.value = JSON.parse(saved)
      scrollToBottom()
    } catch (e) {
      console.error('历史记录解析失败', e)
      localStorage.removeItem(STORAGE_KEY)
    }
  }
})

// 2. 监听消息变化，自动保存到本地
watch(
  messages,
  (newVal) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal))
  },
  { deep: true }
)

// 3. 清空对话
const clearChat = () => {
  if (confirm('确定要清空所有聊天记录吗？')) {
    messages.value = []
    localStorage.removeItem(STORAGE_KEY)
  }
}

// --- 核心对话逻辑 ---
const scrollToBottom = async () => {
  await nextTick()
  if (scrollContainer.value) {
    scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight
  }
}

const sendMessage = async () => {
  const text = inputText.value.trim()
  if (!text || isLoading.value) return

  // 1. 添加用户消息
  messages.value.push({ role: 'user', content: text })
  inputText.value = ''
  isLoading.value = true
  scrollToBottom()

  // 2. 添加 AI 占位气泡
  const aiMessageIndex = messages.value.length
  messages.value.push({ role: 'assistant', content: '' })

  try {
    // 3. 构造上下文（只截取最近 10 条，防止 Token 超限）
    const contextMessages = messages.value
      .slice(0, aiMessageIndex)
      .slice(-10)

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: contextMessages })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.statusMessage || '请求失败')
    }

    if (!response.body) throw new Error('没有返回数据流')

    // 4. 处理流式响应
    const reader = response.body.getReader()
    const decoder = new TextDecoder('utf-8')
    let done = false
    let buffer = ''

    while (!done) {
      const { value, done: readerDone } = await reader.read()
      done = readerDone

      if (value) {
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          const trimmedLine = line.trim()
          if (trimmedLine.startsWith('data: ') && trimmedLine !== 'data: [DONE]') {
            try {
              const data = JSON.parse(trimmedLine.slice(6))
              const content = data.choices[0]?.delta?.content || ''
              if (content) {
                messages.value[aiMessageIndex].content += content
                scrollToBottom()
              }
            } catch (e) {
              // 忽略解析错误
            }
          }
        }
      }
    }
  } catch (error: any) {
    messages.value[aiMessageIndex].content = `⚠️ ${error.message}`
  } finally {
    isLoading.value = false
    scrollToBottom()
    nextTick(() => inputRef.value?.focus())
  }
}
</script>

<style scoped>
/* ===== Material Design 3 色彩变量 ===== */
.chat-page {
  --md-primary: #6750a4;
  --md-on-primary: #ffffff;
  --md-primary-container: #eaddff;
  --md-on-primary-container: #21005d;
  --md-secondary-container: #e8def8;
  --md-on-secondary-container: #1d192b;
  --md-surface: #fdfbff;
  --md-surface-container-low: #f7f2fa;
  --md-surface-container: #f3edf7;
  --md-surface-container-high: #ece6f0;
  --md-outline: #79747e;
  --md-outline-variant: #cac4d0;
  --md-on-surface: #1d1b20;
  --md-on-surface-variant: #49454f;

  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  background: var(--md-surface);
  color: var(--md-on-surface);
  font-family: 'PingFang SC', 'Microsoft YaHei', system-ui, -apple-system, sans-serif;
  overflow: hidden;
}

/* ===== 头部 ===== */
.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  background: var(--md-surface);
  border-bottom: 1px solid var(--md-outline-variant);
  position: sticky;
  top: 0;
  z-index: 10;
}
.chat-header__spacer { width: 56px; }
.chat-header__title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  font-weight: 600;
  color: var(--md-on-surface);
}
.chat-header__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #34c759;
  animation: pulse 2s ease-in-out infinite;
}
.chat-header__clear {
  width: 56px;
  font-size: 14px;
  color: var(--md-primary);
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: right;
  border-radius: 12px;
  padding: 6px 0;
  transition: background 0.2s;
}
.chat-header__clear:hover { background: var(--md-primary-container); }

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.8); }
}

/* ===== 聊天区 ===== */
.chat-main {
  flex: 1;
  overflow-y: auto;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 760px;
  width: 100%;
  margin: 0 auto;
}

/* 欢迎语 */
.chat-welcome {
  margin: auto;
  text-align: center;
  color: var(--md-on-surface-variant);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.chat-welcome__avatar {
  width: 96px;
  height: 96px;
  border-radius: 28px;
  background: var(--md-primary-container);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
}
.chat-welcome__title {
  font-size: 22px;
  font-weight: 600;
  color: var(--md-on-surface);
}
.chat-welcome__sub {
  font-size: 14px;
  max-width: 420px;
  line-height: 1.6;
}

/* ===== 消息 ===== */
.message {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.message--user { flex-direction: row-reverse; }

.message__avatar {
  width: 38px;
  height: 38px;
  border-radius: 14px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}
.message__avatar--ai { background: var(--md-primary); }
.message__avatar--user {
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

.message__bubble {
  max-width: 76%;
  padding: 14px 18px;
  border-radius: 22px;
  line-height: 1.65;
  font-size: 15px;
  word-break: break-word;
  white-space: pre-wrap;
}
.message__bubble--ai {
  background: var(--md-surface-container-high);
  color: var(--md-on-surface);
  border-top-left-radius: 6px;
}
.message__bubble--user {
  background: var(--md-primary);
  color: var(--md-on-primary);
  border-top-right-radius: 6px;
}

/* 打字动画 */
.typing {
  display: flex;
  gap: 5px;
  align-items: center;
  height: 22px;
}
.typing span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--md-outline);
  animation: bounce 1.2s infinite;
}
.typing span:nth-child(2) { animation-delay: 0.15s; }
.typing span:nth-child(3) { animation-delay: 0.3s; }

@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
  30% { transform: translateY(-6px); opacity: 1; }
}

/* ===== 输入区 ===== */
.chat-footer {
  padding: 12px 16px 16px;
  background: var(--md-surface);
  border-top: 1px solid var(--md-outline-variant);
}

.chat-input {
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  background: var(--md-surface-container);
  border-radius: 28px;
  padding: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.2s, background 0.2s;
}
.chat-input:focus-within {
  background: var(--md-surface-container-low);
  box-shadow: 0 4px 18px rgba(103, 80, 164, 0.18);
}

.chat-input__field {
  flex: 1;
  border: none;
  background: transparent;
  resize: none;
  outline: none;
  font-size: 15px;
  line-height: 1.5;
  padding: 8px 12px;
  color: var(--md-on-surface);
  max-height: 132px;
  overflow-y: auto;
  font-family: inherit;
}
.chat-input__field::placeholder { color: var(--md-outline); }

.chat-input__send {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  background: var(--md-primary);
  color: var(--md-on-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: opacity 0.2s, transform 0.1s;
}
.chat-input__send:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.chat-input__send:not(:disabled):hover { opacity: 0.88; }
.chat-input__send:not(:disabled):active { transform: scale(0.94); }

.chat-input__send-icon { width: 22px; height: 22px; }

.spinner { width: 20px; height: 20px; animation: spin 0.8s linear infinite; }
.spinner__track { opacity: 0.25; }
@keyframes spin { to { transform: rotate(360deg); } }

.chat-footer__hint {
  text-align: center;
  font-size: 12px;
  color: var(--md-outline);
  margin-top: 10px;
}
</style>
