import { LogLevel } from '../LogLevel';
import { LogTransport } from '../LogTransport';
import { NativeFileWriteSync } from '../../NativeFileIO';

// 文件输出适配器（模拟实现，支持未来真实扩展）
export class FileTransport implements LogTransport {
  private readonly logFilePath: string;

  constructor(logFilePath: string) {
    this.logFilePath = logFilePath;
  }

  log(level: LogLevel, message: string, timestamp: Date): void {
    const timeStr = timestamp.toISOString();
    const levelStr = ['VERBOSE', 'INFO', 'WARNING', 'ERROR'][level];
    const logContent = `[${timeStr}] [${levelStr}] ${message}\n`;
    NativeFileWriteSync(this.logFilePath, logContent);
  }
}