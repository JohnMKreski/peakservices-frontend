import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-geek-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './geek-header.component.html',
  styleUrls: ['./geek-header.component.css']
})
export class GeekHeaderComponent {}
