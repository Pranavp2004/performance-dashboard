self.onmessage = function(e) {
  const { lastId } = e.data
  let id = lastId || 0
  const tick = () => {
    id++
    const now = Date.now()
    const point = { id, timestamp: now, value: Math.sin(now/500)*50 + Math.random()*20 }
    postMessage({ point })
    setTimeout(tick, 100)
  }
  tick()
}
