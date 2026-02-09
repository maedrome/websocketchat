import { Injectable, signal } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private socket?: Socket;
  private status= signal('Offline');
  private clientsLists = signal<string[]>([]);
  private message=signal<string[]>([]) 
  constructor() { 
  }

  connect(token:string){
    this.socket?.removeAllListeners()
    this.socket = io('https://nest-teslo-seconddb.onrender.com', {
      extraHeaders: {
        authentication:token
      }
    });
    this.socket.on('connect', ()=> {
      this.status.set('Online')
    })
    this.socket.on('disconnect', ()=> {
      this.status.set('Disconnected')
    })
    this.socket.on('clients-updated', (clients:string[])=>{
      this.clientsLists.set(clients)
    })
    this.socket.on('message-from-server', (payload: {fullName:string,message:string})=>{
      this.message.update((current)=>[...current,`${payload.fullName}: ${payload.message}`])
    })
  }

  // Method to send message to the server
  sendMessage(message: string): void {
    this.socket?.emit('message-from-client', {
      id:this.socket.id,
      message
    });
  }

  getClientStatus(){
    return this.status.asReadonly()
  };

  getClientsList(){
    return this.clientsLists.asReadonly()
  }

  getMessage(){
    return this.message.asReadonly()
  }
}
