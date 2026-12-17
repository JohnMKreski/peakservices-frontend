import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-productions-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf],
  templateUrl: './productions-header.component.html',
  styleUrls: ['./productions-header.component.css']
})
export class ProductionsHeaderComponent {
  menuOpen = false;
  toggle() { this.menuOpen = !this.menuOpen; }
  close() { this.menuOpen = false; }
}
