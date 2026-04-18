import { Logger } from './logger/Logger';
import { LogLevel } from './logger/LogLevel';
import { ConsoleTransport } from './logger/transports/ConsoleTransport';
import { FileTransport } from './logger/transports/FileTransport';

// 1. 创建日志实例
const logger = new Logger(LogLevel.Verbose);

// 2. 添加输出适配器（可自由组合）
logger.addTransport(new ConsoleTransport()); // 输出到控制台
logger.addTransport(new FileTransport('./app.log')); // 输出到文件（模拟）

// 3. 使用统一接口打印日志
logger.verbose('调试详细信息');
logger.info('服务器启动成功');
logger.warning('接口响应缓慢');
logger.error({ code: 500, msg: '数据库连接失败' });