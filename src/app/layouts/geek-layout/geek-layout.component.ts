import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GeekHeaderComponent } from '../../core/geek-header/geek-header.component';
import { FooterComponent } from '../../core/footer/footer.component';
import { CursorGlowComponent } from '../../core/cursor-glow/cursor-glow.component';

@Component({
  selector: 'app-geek-layout',
  standalone: true,
  imports: [CursorGlowComponent, GeekHeaderComponent, RouterOutlet, FooterComponent],
  templateUrl: './geek-layout.component.html',
  styleUrls: ['./geek-layout.component.css'],
  host: { class: 'theme-peak-geek' }
})
export class GeekLayoutComponent {}
