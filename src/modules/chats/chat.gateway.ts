import { UseFilters, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { WsThrottlerGuard } from './guards/throttler.guard';
import { ThrottlerExceptionFilter } from './filters/throttle.filter';
import { WsJwtAuthGuard } from './guards/ws-jwt.guard';

@UseGuards(WsJwtAuthGuard, WsThrottlerGuard)
@WebSocketGateway({ cors: true })
@UseFilters(new ThrottlerExceptionFilter())
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  @Throttle({ default: { limit: 45, ttl: 60000 } })
  @SubscribeMessage('message')
  handleMessage(
    @MessageBody() message: string,
    @ConnectedSocket() client: Socket,
  ): void {
    const user = client.data.user;

    this.server.emit('message', {
      client: client.id,
      type: 'message',
      message,
      user,
    });
  }

  @SubscribeMessage('client-connect')
  handleConnect(@ConnectedSocket() client: Socket): void {
    const user = client.data.user;

    this.server.emit('message', {
      client: null,
      type: 'info',
      message: `${user.name} has been connected`,
    });
  }

  @SubscribeMessage('disconnect')
  handleDisconnect(@ConnectedSocket() client: Socket): void {
    const user = client.data.user;

    this.server.emit('message', {
      client: null,
      type: 'info',
      message: `${user.name} has been disconnected`,
    });
  }
}
