import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-geek-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf],
  templateUrl: './geek-header.component.html',
  styleUrls: ['./geek-header.component.css']
})
export class GeekHeaderComponent {
  menuOpen = false;
  toggle() { this.menuOpen = !this.menuOpen; }
  close() { this.menuOpen = false; }
}
