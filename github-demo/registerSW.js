/**
 * PWA Service Worker 注册脚本
 * 每次加载页面时检查并更新 SW，同时清除旧缓存
 */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    // 1. 注销所有旧的 Service Workers
    const registrations = await navigator.serviceWorker.getRegistrations()
    for (const reg of registrations) {
      await reg.unregister()
    }

    // 2. 等待旧 SW 完全停止
    await new Promise(r => setTimeout(r, 500))

    // 3. 注册新的 Service Worker（如果存在）
    try {
      const swPath = '/sw.js'
      const resp = await fetch(swPath, { cache: 'no-store' })
      if (resp.ok) {
        await navigator.serviceWorker.register(swPath, { scope: '/' })
        console.log('[SW] 新 Service Worker 已注册')
      } else {
        console.log('[SW] 无 Service Worker，跳过注册')
      }
    } catch (e) {
      console.log('[SW] 注册失败:', e)
    }
  })
}
