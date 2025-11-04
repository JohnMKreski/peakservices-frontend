import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Content, ContentService } from '../../core/content.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-geek-page',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe],
  templateUrl: './geek-page.component.html'
})
export class GeekPageComponent {
  content$!: Observable<Content>;

  constructor(private content: ContentService) {
    this.content$ = this.content.getLanding('geek');
  }
}
