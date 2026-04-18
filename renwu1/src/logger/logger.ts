import { LogLevel } from './LogLevel';
import { LogTransport } from './LogTransport';

export class Logger {
  // 最小输出级别：低于该级别的日志不会输出
  private minLevel: LogLevel;
  // 日志输出适配器列表（支持同时输出到多个渠道）
  private readonly transports: LogTransport[] = [];

  constructor(minLevel: LogLevel = LogLevel.Verbose) {
    this.minLevel = minLevel;
  }

  // 添加输出适配器
  addTransport(transport: LogTransport): void {
    this.transports.push(transport);
  }

  // 设置最小日志级别
  setLevel(level: LogLevel): void {
    this.minLevel = level;
  }

  // ==================== 统一对外日志接口 ====================
  verbose(message: unknown): void {
    this.write(LogLevel.Verbose, message);
  }

  info(message: unknown): void {
    this.write(LogLevel.Info, message);
  }

  warning(message: unknown): void {
    this.write(LogLevel.Warning, message);
  }

  error(message: unknown): void {
    this.write(LogLevel.Error, message);
  }

  // ==================== 内部核心写入逻辑 ====================
  private write(level: LogLevel, message: unknown): void {
    // 级别过滤：低于最小级别不输出
    if (level < this.minLevel) return;

    // 统一格式化日志内容
    const msgStr = this.serializeMessage(message);
    const now = new Date();

    // 分发给所有适配器输出
    this.transports.forEach(transport => {
      transport.log(level, msgStr, now);
    });
  }

  // 序列化日志内容：支持字符串、对象、数字等所有类型
  private serializeMessage(message: unknown): string {
    if (typeof message === 'string') return message;
    try {
      return JSON.stringify(message);
    } catch {
      return String(message);
    }
  }
}