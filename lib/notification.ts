    import pino from "pino-pretty";

    const logger = pino({
      transport: {
        target: "pino-pretty",
        options: {
          colorize: true,
        },
      },
    });

    export function log(message: string, data?: any) {
      logger.info(data, message);
    }

    export function error(message: string, data?: any) {
      logger.error(data, message);
    }