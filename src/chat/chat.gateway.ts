
import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})


export class ChatGateway {
  @SubscribeMessage('message') //Método que irá receber a mensagem do front
  handleMessage(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    console.log('Mensagem recebida:', data);

    // responde só para quem enviou
    /*client.emit('message', {
      text: 'Mensagem recebida com sucesso 🚀',
    });*/
  }
}

