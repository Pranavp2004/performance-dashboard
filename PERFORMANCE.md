# PERFORMANCE Report

## Summary
- Target: 60 FPS with 10k+ points
- Data tick: 100ms simulated
- Strategies: Canvas rendering, RAF loop, sliding window, Web Worker

## Benchmarks
- Measure FPS using PerformanceMonitor and Chrome DevTools
- Measure memory growth via performance.memory in Chromium

## Techniques
- useMemo/useCallback to avoid rerenders
- requestAnimationFrame for canvas drawing
- Offload heavy aggregation to Web Worker
- Level-of-detail aggregation for zoomed-out views

## Scaling
- Use OffscreenCanvas in worker for main-thread-free rendering
- Server-side aggregation for long time ranges
