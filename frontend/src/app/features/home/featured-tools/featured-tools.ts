import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

interface Tool {
  id: number;
  name: string;
  category: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-featured-tools',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatIconModule, MatButtonModule, MatChipsModule],
  templateUrl: './featured-tools.html',
  styleUrl: './featured-tools.scss'
})
export class FeaturedToolsComponent {
  tools: Tool[] = [
    { id: 1, name: 'Cordless Drill Pro', category: 'Power Tools', description: '18V brushless motor, 2-speed gearbox, LED work light included.', icon: 'hardware' },
    { id: 2, name: 'Combination Spanner Set', category: 'Hand Tools', description: '12-piece metric set, chrome vanadium steel, mirror polished.', icon: 'build' },
    { id: 3, name: 'Laser Level 360°', category: 'Measuring', description: 'Self-levelling, 30m range, horizontal and vertical lines.', icon: 'straighten' },
    { id: 4, name: 'Angle Grinder 125mm', category: 'Power Tools', description: '900W motor, 11,000 RPM, includes cutting and grinding discs.', icon: 'bolt' },
  ];
}
