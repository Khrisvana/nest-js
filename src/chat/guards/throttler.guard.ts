import { Injectable } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerException } from '@nestjs/throttler';
import { ThrottlerRequest } from '@nestjs/throttler/dist/throttler.guard.interface';

@Injectable()
export class WsThrottlerGuard extends ThrottlerGuard {
  async handleRequest(request: ThrottlerRequest): Promise<boolean> {
    const { context, limit, throttler, ttl } = request;

    const client = context.switchToWs().getClient();
    const ip = client.conn.remoteAddress;
    const key = this.generateKey(context, ip, throttler.name);

    const storageRecord = await this.storageService.increment(
      key,
      ttl,
      limit,
      60000,
      'test',
    );

    if (storageRecord?.totalHits > limit) {
      throw new ThrottlerException();
    }

    return true;
  }
}
