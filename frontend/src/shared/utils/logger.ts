type LogLevel = "info" | "warn" | "error" | "debug";

const COLORS: Record<LogLevel, string> = {
  info: "color:#00ad37;font-weight:bold",
  warn: "color:#e4a800;font-weight:bold",
  error: "color:#d32f2f;font-weight:bold",
  debug: "color:#666",
};

function format(level: LogLevel, scope: string, message: string, ...rest: unknown[]) {
  const ts = new Date().toISOString();
  // eslint-disable-next-line no-console
  console.log(`%c[${ts}] [${level.toUpperCase()}] [${scope}] ${message}`, COLORS[level], ...rest);
}

export const logger = {
  info: (scope: string, message: string, ...rest: unknown[]) => format("info", scope, message, ...rest),
  warn: (scope: string, message: string, ...rest: unknown[]) => format("warn", scope, message, ...rest),
  error: (scope: string, message: string, ...rest: unknown[]) => format("error", scope, message, ...rest),
  debug: (scope: string, message: string, ...rest: unknown[]) => format("debug", scope, message, ...rest),
};
