// 日志级别枚举，数值越大优先级越高
export enum LogLevel {
    Verbose = 0,
    Info = 1,
    Warning = 2,
    Error = 3,
  }
  
  // 日志级别名称映射（用于输出展示）
  export const LogLevelName: Record<LogLevel, string> = {
    [LogLevel.Verbose]: 'VERBOSE',
    [LogLevel.Info]: 'INFO',
    [LogLevel.Warning]: 'WARNING',
    [LogLevel.Error]: 'ERROR',
  };