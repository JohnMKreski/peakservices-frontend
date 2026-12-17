import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductionsHeaderComponent } from '../../core/productions-header/productions-header.component';
import { FooterComponent } from '../../core/footer/footer.component';
import { CursorGlowComponent } from '../../core/cursor-glow/cursor-glow.component';

@Component({
  selector: 'app-productions-layout',
  standalone: true,
  imports: [CursorGlowComponent, ProductionsHeaderComponent, RouterOutlet, FooterComponent],
  templateUrl: './productions-layout.component.html',
  styleUrls: ['./productions-layout.component.css'],
  host: { class: 'theme-peak-productions' }
})
export class ProductionsLayoutComponent {}
