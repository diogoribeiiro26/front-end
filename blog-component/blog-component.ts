// src/app/blog-component/blog-component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importe o CommonModule

export interface Post {
  titulo: string;
  autor: string;
  data: Date;
  conteudo: string;
  curtidas: number;
  comentarios: { autor: string; texto: string; }[];
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog-component.html', 
  styleUrls: ['./blog-component.css']
})
export class BlogComponent {
  posts: Post[] = [
    {
      titulo: 'Setembro Amarelo',
      autor: 'Diogo Ribeiro',
      data: new Date('2025-09-10'),
      conteudo: 'Sua vida importa.',
      curtidas: 0,
      comentarios: []
    },
    {
      titulo: 'Importância do setembro amarelo nas escolas.',
      autor: 'Isabela Jacob',
      data: new Date('2025-09-12'),
      conteudo: 'Suicídios diminuem após palestras nas escolas',
      curtidas: 0,
      comentarios: []
    },
    {
      titulo: 'Projeto social em setembro',
      autor: 'Ana Costa',
      data: new Date('2025-09-14'),
      conteudo: 'Projetos diminuem os índices de suicídios em setembro',
      curtidas: 0,
      comentarios: []
    }
  ];

  curtir(index: number) {
    if (this.posts[index]) {
      this.posts[index].curtidas++;
    }
  }

  adicionarComentario(index: number, texto: string) {
    if (this.posts[index] && texto.trim() !== '') {
      this.posts[index].comentarios.push({
        autor: 'Usuário Anônimo',
        texto: texto.trim()
      });
    }
  }
}