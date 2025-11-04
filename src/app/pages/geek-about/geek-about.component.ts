import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Content, ContentService } from '../../core/content.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-geek-about',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe],
  templateUrl: './geek-about.component.html'
})
export class GeekAboutComponent {
  content$!: Observable<Content>;

  constructor(private content: ContentService) {
    this.content$ = this.content.get('geek', 'about');
  }
}
