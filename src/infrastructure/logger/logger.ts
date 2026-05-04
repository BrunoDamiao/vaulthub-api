import pino from 'pino';
import { config } from '@/config/env/envConfig';

export const pinoOptions = {
  // level: config.env === 'production' ? 'info' : 'debug',
  level: config.server.logLevel,
  base: { service: config.server.apiName },
  timestamp: pino.stdTimeFunctions.isoTime,
}

export const logger = pino(pinoOptions);