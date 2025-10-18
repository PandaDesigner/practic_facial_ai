/**
 * Logger utility for the facial recognition application
 * Provides structured logging with different levels and formatting
 */

export const enum LogLevel {
  _DEBUG = 0,
  _INFO = 1,
  _WARN = 2,
  _ERROR = 3,
}

export interface LogEntry {
  timestamp: Date;
  level: LogLevel;
  message: string;
  context?: string;
  data?: unknown;
}

/**
 * Logger class for structured application logging
 * Supports different log levels and contextual information
 */
export class Logger {
  private context: string;
  private minLevel: LogLevel;

  constructor(context: string = "App", minLevel: LogLevel = LogLevel._INFO) {
    this.context = context;
    this.minLevel = minLevel;
  }

  /**
   * Create a log entry with the specified level and message
   */
  private createLogEntry(level: LogLevel, message: string, data?: unknown): LogEntry {
    return {
      timestamp: new Date(),
      level,
      message,
      context: this.context,
      data,
    };
  }

  /**
   * Format log entry for console output
   */
  private formatLogEntry(entry: LogEntry): string {
    const timestamp = entry.timestamp.toISOString();
    const levelNames = ["DEBUG", "INFO", "WARN", "ERROR"];
    const levelName = levelNames[entry.level] || "UNKNOWN";
    const context = entry.context ? `[${entry.context}]` : "";
    const dataStr = entry.data ? ` ${JSON.stringify(entry.data)}` : "";

    return `${timestamp} ${levelName} ${context} ${entry.message}${dataStr}`;
  }

  /**
   * Log a message if it meets the minimum level requirement
   */
  private log(level: LogLevel, message: string, data?: unknown): void {
    if (level < this.minLevel) {
      return;
    }

    const entry = this.createLogEntry(level, message, data);
    const formattedMessage = this.formatLogEntry(entry);

    switch (level) {
      case LogLevel._DEBUG:
        console.debug(formattedMessage);
        break;
      case LogLevel._INFO:
        console.info(formattedMessage);
        break;
      case LogLevel._WARN:
        console.warn(formattedMessage);
        break;
      case LogLevel._ERROR:
        console.error(formattedMessage);
        break;
    }
  }

  /**
   * Log debug message
   */
  public debug(message: string, data?: unknown): void {
    this.log(LogLevel._DEBUG, message, data);
  }

  /**
   * Log info message
   */
  public info(message: string, data?: unknown): void {
    this.log(LogLevel._INFO, message, data);
  }

  /**
   * Log warning message
   */
  public warn(message: string, data?: unknown): void {
    this.log(LogLevel._WARN, message, data);
  }

  /**
   * Log error message
   */
  public error(message: string, data?: unknown): void {
    this.log(LogLevel._ERROR, message, data);
  }

  /**
   * Set minimum log level
   */
  public setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }

  /**
   * Get current context
   */
  public getContext(): string {
    return this.context;
  }
}
