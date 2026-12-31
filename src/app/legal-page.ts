import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { legalPages } from './legal-pages';

@Component({
  selector: 'app-legal-page',
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive],
  templateUrl: './legal-page.html',
  styleUrl: './legal-page.scss',
})
export class LegalPage {
  readonly pages = legalPages;
  readonly path = inject(ActivatedRoute).snapshot.routeConfig?.path;
  readonly email = 'akram_cse@yahoo.com';
}
