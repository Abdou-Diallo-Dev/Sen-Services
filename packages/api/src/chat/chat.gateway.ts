import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway {
  @SubscribeMessage('message')
  handleMessage(@MessageBody() payload: { from: string; to: string; text: string }) {
    return {
      event: 'message',
      data: payload,
      note: 'Chat temps réel Socket.io actif (MVP gateway).'
    };
  }
}
