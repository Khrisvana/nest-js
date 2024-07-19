import { ExceptionFilter, Catch, ArgumentsHost } from '@nestjs/common';
import { ThrottlerException } from '@nestjs/throttler';

@Catch(ThrottlerException)
export class ThrottlerExceptionFilter implements ExceptionFilter {
  catch(exception: ThrottlerException, host: ArgumentsHost) {
    const ctx = host.switchToWs();
    const client = ctx.getClient();

    client.emit('error', {
      type: 'throttled',
      message: 'Too many requests. Please try again later.',
    });
  }
}
