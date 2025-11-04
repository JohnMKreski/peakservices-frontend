import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-productions-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './productions-header.component.html',
  styleUrls: ['./productions-header.component.css']
})
export class ProductionsHeaderComponent {}
