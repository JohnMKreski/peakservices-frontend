import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Content, ContentService } from '../../core/content.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-productions-page',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe],
  templateUrl: './productions-page.component.html'
})
export class ProductionsPageComponent {
  content$!: Observable<Content>;

  constructor(private content: ContentService) {
    this.content$ = this.content.getLanding('productions');
  }
}
