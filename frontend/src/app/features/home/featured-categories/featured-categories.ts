import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

interface Category {
  name: string;
  description: string;
  icon: string;
  slug: string;
}

@Component({
  selector: 'app-featured-categories',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './featured-categories.html',
  styleUrl: './featured-categories.scss'
})
export class FeaturedCategoriesComponent {
  categories: Category[] = [
    { name: 'Power Tools', description: 'Drills, saws, grinders and more', icon: 'bolt', slug: 'power-tools' },
    { name: 'Hand Tools', description: 'Hammers, wrenches, screwdrivers', icon: 'handyman', slug: 'hand-tools' },
    { name: 'Measuring', description: 'Levels, tape measures, laser tools', icon: 'straighten', slug: 'measuring' },
    { name: 'Safety', description: 'Gloves, goggles, helmets and gear', icon: 'security', slug: 'safety' },
    { name: 'Storage', description: 'Toolboxes, cabinets, organisers', icon: 'inventory_2', slug: 'storage' },
    { name: 'Accessories', description: 'Bits, blades, lubricants', icon: 'settings', slug: 'accessories' },
  ];
}
