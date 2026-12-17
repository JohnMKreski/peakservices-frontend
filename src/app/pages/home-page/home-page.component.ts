import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursorGlowComponent } from '../../core/cursor-glow/cursor-glow.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, CursorGlowComponent],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent {}
