import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GeekHeaderComponent } from '../../core/geek-header/geek-header.component';
import { FooterComponent } from '../../core/footer/footer.component';

@Component({
  selector: 'app-geek-layout',
  standalone: true,
  imports: [GeekHeaderComponent, RouterOutlet, FooterComponent],
  templateUrl: './geek-layout.component.html',
  styleUrls: ['./geek-layout.component.css'],
  host: { class: 'theme-peak-geek' }
})
export class GeekLayoutComponent {}
