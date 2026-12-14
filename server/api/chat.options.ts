// server/api/chat.options.ts
// 专门处理 CORS 预检（OPTIONS）请求。
// cors: true 只负责注入响应头，不会自动应答 OPTIONS，
// 因此需要显式返回 204，避免预检落到 404 导致浏览器报跨域。
export default defineEventHandler((event) => {
  event.node.res.statusCode = 204
  return ''
})
