import { Component } from '@angular/core';
import { PongalGreetingComponent } from './pongal-greeting/pongal-greeting.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [PongalGreetingComponent]
})
export class App {}
