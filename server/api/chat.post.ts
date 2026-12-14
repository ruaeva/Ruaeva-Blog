// server/api/chat.post.ts
import type { H3Event } from 'h3'

/**
 * 简单的 IP 限流配置（内存版）
 */
const RATE_LIMIT_WINDOW_MS = 60 * 1000 // 1 分钟
const RATE_LIMIT_MAX_REQUESTS = 10 // 每分钟最多 10 次请求

// 用于存储 IP 的请求记录 (建议放在文件顶层，全局共享)
const ipRequestMap = new Map<string, { count: number; resetTime: number }>()

export default defineEventHandler(async (event: H3Event) => {
  // ==========================================
  // 0. CORS：响应头由 nuxt.config.ts 的 nitro.routeRules (cors: true) 统一注入，
  //    预检 OPTIONS 由同目录 chat.options.ts 处理。
  // ==========================================

  // ==========================================
  // 1. 获取客户端 IP 并进行限流检查
  // ==========================================
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown-ip'
  const now = Date.now()
  const record = ipRequestMap.get(ip)

  if (record) {
    if (now > record.resetTime) {
      ipRequestMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS })
    } else if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
      throw createError({
        statusCode: 429,
        statusMessage: '请求过于频繁，请喝杯茶休息 1 分钟后再试吧~',
      })
    } else {
      record.count++
    }
  } else {
    ipRequestMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS })
  }

  // ==========================================
  // 2. 校验 API 配置
  // ==========================================
  const config = useRuntimeConfig()
  const apiKey = config.deepseekApiKey

  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: '服务器未配置 apikey，请检查配置文件',
    })
  }

  try {
    // ==========================================
    // 3. 解析并处理请求参数
    // ==========================================
    const body = await readBody(event)
    let messages = body.messages

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      throw createError({ statusCode: 400, statusMessage: '请求参数错误：messages 不能为空' })
    }

    // 上下文截断
    const MAX_CONTEXT_MESSAGES = 10
    if (messages.length > MAX_CONTEXT_MESSAGES) {
      messages = messages.slice(-MAX_CONTEXT_MESSAGES)
    }

    // ==========================================
    // 4. 请求 DeepSeek API
    // ==========================================
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: messages,
        stream: true,
        temperature: 0.7,
        max_tokens: 2048,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      const errorMessage = errorData.error?.message || '接口请求失败'
      
      console.error(`[DeepSeek API Error] Status: ${response.status}`, errorData)
      
      throw createError({
        statusCode: response.status === 402 ? 402 : 500,
        statusMessage: response.status === 402 ? 'API 额度已耗尽' : errorMessage,
      })
    }

    if (!response.body) {
      throw createError({ statusCode: 500, statusMessage: '未返回数据流' })
    }

    // ==========================================
    // 5. 将流返回给前端
    // ==========================================
    return sendStream(event, response.body)

  } catch (error: any) {
    console.error('[Server API Error]', error)
    
    if (error.statusCode) throw error
    
    throw createError({
      statusCode: 500,
      statusMessage: error.message || '服务器内部错误',
    })
  }
})