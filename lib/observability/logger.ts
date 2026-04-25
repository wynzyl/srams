type LogLevel = "info" | "warn" | "error";

type LogContext = {
  requestId?: string;
  actorId?: string;
  action?: string;
  target?: string;
  metadata?: Record<string, unknown>;
};

function writeLog(level: LogLevel, message: string, context: LogContext = {}) {
  const payload = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...context,
  };

  console[level](JSON.stringify(payload));
}

export const logger = {
  info: (message: string, context?: LogContext) => writeLog("info", message, context),
  warn: (message: string, context?: LogContext) => writeLog("warn", message, context),
  error: (message: string, context?: LogContext) => writeLog("error", message, context),
};
