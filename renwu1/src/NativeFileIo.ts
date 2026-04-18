/**
 * 模拟原生同步文件写入方法
 * @param filePath 文件路径
 * @param buffer 日志内容
 */
export function NativeFileWriteSync(filePath: string, buffer: string): void {
    console.log(`[File IO ${filePath}] ${buffer}`);
  }