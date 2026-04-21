import { Component } from '@angular/core';
import { HeroBannerComponent } from './hero-banner/hero-banner';
import { FeaturedCategoriesComponent } from './featured-categories/featured-categories';
import { FeaturedToolsComponent } from './featured-tools/featured-tools';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroBannerComponent, FeaturedCategoriesComponent, FeaturedToolsComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {}
