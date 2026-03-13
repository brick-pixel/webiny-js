import { createAbstraction } from "@webiny/feature/api";

export interface ILogger {
    /**
     * Log a trace-level message with optional additional arguments.
     */
    trace(objOrMsg: object | string, ...args: any[]): void;

    /**
     * Log a debug-level message with optional additional arguments.
     */
    debug(objOrMsg: object | string, ...args: any[]): void;

    /**
     * Log an info-level message with optional additional arguments.
     */
    info(objOrMsg: object | string, ...args: any[]): void;

    /**
     * Log a warning-level message with optional additional arguments.
     */
    warn(objOrMsg: object | string, ...args: any[]): void;

    /**
     * Log an error-level message with optional additional arguments.
     */
    error(objOrMsg: object | string, ...args: any[]): void;

    /**
     * Log a fatal-level message with optional additional arguments.
     */
    fatal(objOrMsg: object | string, ...args: any[]): void;

    /**
     * Log a generic message (defaults to info level) with optional additional arguments.
     */
    log(objOrMsg: object | string, ...args: any[]): void;
}

export const Logger = createAbstraction<ILogger>("Logger");

export namespace Logger {
    export type Interface = ILogger;
}
