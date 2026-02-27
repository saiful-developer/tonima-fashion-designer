import { Component, OnInit, inject } from '@angular/core';
import { ExperienceCardComponent } from '../experience-card/experience-card.component';
import { Experience } from '../../../../models/experience.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { LinkButtonComponent } from '@shared/components/link-button/link-button.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [ExperienceCardComponent, TitleComponent, LinkButtonComponent],
  template: `
    <section id="experience">
      <app-title>Experience</app-title>
      <ul class="mt-10 flex flex-col gap-3">
        @for (experience of experiences; track $index) {
          <li>
            <app-experience-card [experience]="experience" />
          </li>
        }
      </ul>
      <app-link-button
        href="https://www.linkedin.com/in/tonima-akter/"
        btnStyle="base"
        class="mt-8 flex underline"
        >Read more...</app-link-button
      >
    </section>
  `,
})
export class ExperienceComponent {

  experiences: Experience[] = [

    {
      company: 'Nafisa Int’l Trading (BD) Ltd.',
      location: 'Plot # 08 , Road # 1/A, Gulshan-1, Dhaka, Gulshan 1212, BD',
      description: 'Fashion Designer at Nafisa Int’l Trading (BD) Ltd.',
      position: 'Fashion Designer',
      url: 'https://www.linkedin.com/company/nafisabd/',
      startDate: 'Jan 2025',
      endDate: 'Present',
      remote: false,
      highlights: [
        'Fashion Designer at Nafisa Int’l Trading (BD) Ltd.',
        'Fashion Designer at Nafisa Int’l Trading (BD) Ltd.',
        'Fashion Designer at Nafisa Int’l Trading (BD) Ltd.',
      ],
    },
    {
      company: 'ECO Sourcing Limited',
      location: '14th Floor, Tower of Aakash, Plot 54, Road, 132 Gulshan Ave, Dhaka 1212',
      description: 'Fashion Designer at ECO Sourcing Limited',
      position: 'Trainee Fashion Designer',
      url: 'https://www.linkedin.com/company/ecosourcingltd/',
      startDate: 'Aug 2024',
      endDate: 'Jan 2025',
      remote: false,
      highlights: [
        'Fashion Designer at ECO Sourcing Limited',
        'Fashion Designer at ECO Sourcing Limited',
        'Fashion Designer at ECO Sourcing Limited'
      ],
    },

  ];

}
