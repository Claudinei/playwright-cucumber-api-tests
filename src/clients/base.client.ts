import { APIRequestContext, APIResponse } from '@playwright/test';
import { logger } from '../utils/logger';

export abstract class BaseClient {
  constructor(protected readonly request: APIRequestContext) {}

  protected async log(method: string, url: string, res: APIResponse): Promise<APIResponse> {
    logger.info(`${method} ${url} -> ${res.status()}`);
    return res;
  }
}
