import { onCLS, onINP, onLCP, Metric } from 'web-vitals';

// 定义性能指标接口
interface PerformanceMetrics {
  lcp?: number;
  fid?: number;
  cls?: number;
  loadTime?: number;
  domLoadTime?: number;
}

// 性能指标数据存储
const performanceData = {
  startTime: performance.now(),
  metrics: {} as PerformanceMetrics
};

// 记录页面加载开始时间
console.log('页面开始加载时间:', new Date().toISOString());

// 监控LCP (最大内容绘制)
onLCP((metric: Metric) => {
  const lcpTime = metric.value;
  performanceData.metrics.lcp = lcpTime;
  console.log(`LCP (最大内容绘制): ${lcpTime.toFixed(2)}ms`);
  reportPerformance();
});

// 监控INP (交互到下次绘制)
onINP((metric: Metric) => {
  const inpTime = metric.value;
    performanceData.metrics.fid = inpTime;
  console.log(`INP (交互到下次绘制): ${inpTime.toFixed(2)}ms`);
  reportPerformance();
});

// 监控CLS (累积布局偏移)
onCLS((metric: Metric) => {
  const clsValue = metric.value;
  performanceData.metrics.cls = clsValue;
  console.log(`CLS (累积布局偏移): ${clsValue.toFixed(4)}`);
  reportPerformance();
});

// 计算并报告总加载时间
window.addEventListener('load', () => {
  const loadTime = performance.now() - performanceData.startTime;
  performanceData.metrics.loadTime = loadTime;
  console.log(`总加载时间: ${loadTime.toFixed(2)}ms`);
  reportPerformance();
});

// 计算并报告首屏渲染时间
window.addEventListener('DOMContentLoaded', () => {
  const domLoadTime = performance.now() - performanceData.startTime;
  performanceData.metrics.domLoadTime = domLoadTime;
  console.log(`DOM加载完成时间: ${domLoadTime.toFixed(2)}ms`);
  reportPerformance();
});

// 综合报告性能数据
function reportPerformance() {
  // 当所有指标都收集完成后输出综合报告
  if (
    performanceData.metrics.lcp &&
    performanceData.metrics.fid &&
    performanceData.metrics.cls &&
    performanceData.metrics.loadTime &&
    performanceData.metrics.domLoadTime
  ) {
    console.log('===== 性能指标综合报告 =====');
    console.log(`页面加载完成时间: ${performanceData.metrics.loadTime.toFixed(2)}ms`);
    console.log(`DOM内容加载完成时间: ${performanceData.metrics.domLoadTime.toFixed(2)}ms`);
    console.log(`最大内容绘制(LCP): ${performanceData.metrics.lcp.toFixed(2)}ms`);
    console.log(`首次输入延迟(FID): ${performanceData.metrics.fid.toFixed(2)}ms`);
    console.log(`累积布局偏移(CLS): ${performanceData.metrics.cls.toFixed(4)}`);
    console.log('============================');
  }
}

// 导出函数以便在需要时手动触发报告
export function triggerPerformanceReport() {
  reportPerformance();
}