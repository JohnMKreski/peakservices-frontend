import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { ContentService, WorkContent } from '../../core/content.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-geek-work',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe],
  templateUrl: './geek-work.component.html'
})
export class GeekWorkComponent {
  work$!: Observable<WorkContent>;

  constructor(private content: ContentService) {
    this.work$ = this.content.getWork('geek');
  }
}
