import { WebSocketService } from './../services/webSocketService';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-chat-front',
  imports: [ReactiveFormsModule],
  templateUrl: './chat-front.html',
  styles: ``,
})
export default class ChatFront{ 
  private webSocketService = inject(WebSocketService)
  status = this.webSocketService.getClientStatus()
  clientsList = this.webSocketService.getClientsList()
  messageList = this.webSocketService.getMessage();
  jwtToken = signal<string>('')
  fb = inject(FormBuilder);
  myForm = this.fb.group({
    message: ['', [Validators.required], []],
  }) 
  messagesList=[]
  constructor() {}

  connectToServer(){
    // console.log(this.jwtToken())
    if(this.jwtToken().trim().length <= 0) return alert('Enter a valid web token')    
    this.webSocketService.connect(this.jwtToken())
  }

  handleEnter(event: any): void {
  // Solo si NO se está presionando Shift
  if (!event.shiftKey) {
    event.preventDefault(); // Previene el salto de línea
    this.onSubmit();
  }
  // Si presiona Shift + Enter, permite el salto de línea normal
  }

  onSubmit = () => {
    if(this.myForm.invalid){
      this.myForm.markAllAsTouched();
      return;
    }
    const message = this.myForm.controls.message.value?.trim();
    this.webSocketService.sendMessage(message!)
    this.myForm.reset();
  }

}
