import { Component } from '@angular/core';
import { TitleComponent } from "@shared/components/title/title.component";

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [TitleComponent],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent {

  projects = [
    {
      id: 1,
      title: 'Portfolio Selection',
      description: 'A compilation of flat sketches, 3D visuals, and technical specs.',
      image: './assets/portfolio/1.jpg',
      link: 'https://drive.google.com/file/d/1_Cr7ZjkfZr__uFJDwcUiap7S94xTSJoM/view'
    },
    {
      id: 2,
      title: 'Editorial Fashion Shots',
      description: 'This special edition honors Lalon Shah—his timeless songs, spiritual wisdom, and message of unity beyond all divisions. Through this tribute, I hope to celebrate his enduring influence and inspire a deeper understanding of our shared humanity.',
      image: './assets/portfolio/lalon2.webp',
      link: './assets/portfolio/Tonima - Lalon - magazin.pdf'
    }
  ]

  

}
