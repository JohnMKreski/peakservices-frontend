import { Component } from '@angular/core';
import { AsyncPipe, NgClass, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GeekPageContent, ContentService } from '../../core/content.service';
import { PhotoFrameComponent } from '../../core/photo-frame/photo-frame.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-geek-page',
  standalone: true,
  imports: [NgIf, NgFor, NgClass, AsyncPipe, RouterLink, PhotoFrameComponent],
  templateUrl: './geek-page.component.html'
})
export class GeekPageComponent {
  page$: Observable<GeekPageContent>;

  constructor(private content: ContentService) {
    this.page$ = this.content.getGeekPage();
  }

  /** The detailed service list that belongs to a pillar (matched by name), if any. */
  itemsFor(p: GeekPageContent, pillarName: string): string[] | undefined {
    return p.services.find((group) => group.name === pillarName)?.items;
  }
}
