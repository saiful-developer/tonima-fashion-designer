import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeaderComponent,
    ExperienceComponent,
    SkillsComponent,
    PortfolioComponent,
  ],
  template: `
    <div class="flex justify-center py-16 print:py-0 md:py-28">
      <main class="mx-4 flex w-full max-w-3xl flex-col gap-20 md:mx-8">
        <app-header />
        <app-experience />
        <app-portfolio />
        <app-skills />
      </main>
    </div>
  `,
})
export class HomeComponent {}
