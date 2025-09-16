// src/app/app.ts

import { Component } from '@angular/core';
// O caminho deve ser "./blog-component/blog-component" para encontrar o arquivo correto
import { BlogComponent } from './blog-component/blog-component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BlogComponent],
  templateUrl: './app.html', // O app.ts usa o seu próprio app.html
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Hello, Blog';
}