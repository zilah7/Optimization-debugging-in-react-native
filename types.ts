
export interface ErrorLog {
  id: string;
  message: string;
  stack?: string;
  componentStack?: string;
  timestamp: number;
  severity: 'error' | 'warning' | 'info';
}

export interface OptimizationLog extends ErrorLog {
  technique?: string;
  impact?: 'High' | 'Medium' | 'Low';
}

export interface OptimizationAdvice {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  codeSnippet?: string;
}

export interface AnimationMetrics {
  fps: number;
  droppedFrames: number;
  renderTime: number;
  timestamp: number;
}

export interface CardData {
  id: number | string;
  title: string;
  description: string;
  color: string;
  image?: string;
}
