import { LogLevel } from './LogLevel';

// 日志输出适配器接口（依赖倒置原则，便于扩展）
export interface LogTransport {
  /**
   * 输出日志的统一方法
   * @param level 日志级别
   * @param message 日志内容
   * @param timestamp 日志时间戳
   */
  log(level: LogLevel, message: string, timestamp: Date): void;
}