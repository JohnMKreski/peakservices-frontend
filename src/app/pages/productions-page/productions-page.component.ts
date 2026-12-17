import { Component } from '@angular/core';
import { AsyncPipe, NgClass, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BeatsPageContent, ContentService } from '../../core/content.service';
import { PhotoFrameComponent } from '../../core/photo-frame/photo-frame.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-productions-page',
  standalone: true,
  imports: [NgIf, NgFor, NgClass, AsyncPipe, RouterLink, PhotoFrameComponent],
  templateUrl: './productions-page.component.html'
})
export class ProductionsPageComponent {
  page$: Observable<BeatsPageContent>;

  constructor(private content: ContentService) {
    this.page$ = this.content.getBeatsPage();
  }
}
