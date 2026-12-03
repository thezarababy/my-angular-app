import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Hello, {{name}}</h1>
  <button (click)="name= 'Angular'">Reset</button>
  `
})
class App {name='World';}

bootstrapApplication(App);