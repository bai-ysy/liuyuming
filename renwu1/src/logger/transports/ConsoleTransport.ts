import { LogLevel } from '../LogLevel';
import { LogTransport } from '../LogTransport';

// 控制台输出适配器
export class ConsoleTransport implements LogTransport {
  log(level: LogLevel, message: string, timestamp: Date): void {
    const timeStr = timestamp.toISOString();
    const levelStr = ['VERBOSE', 'INFO', 'WARNING', 'ERROR'][level];
    const logMsg = `[${timeStr}] [${levelStr}] ${message}`;

    switch (level) {
      case LogLevel.Verbose:
      case LogLevel.Info:
        console.log(logMsg);
        break;
      case LogLevel.Warning:
        console.warn(logMsg);
        break;
      case LogLevel.Error:
        console.error(logMsg);
        break;
    }
  }
}