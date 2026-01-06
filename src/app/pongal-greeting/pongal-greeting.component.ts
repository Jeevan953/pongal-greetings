import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-pongal-greeting',
  standalone: true,
  imports: [NgFor],
  templateUrl: './pongal-greeting.component.html',
  styleUrls: ['./pongal-greeting.component.css']
})
export class PongalGreetingComponent {
  confetti = Array(40);
}
