import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { ContentService, WorkContent } from '../../core/content.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-productions-work',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe],
  templateUrl: './productions-work.component.html'
})
export class ProductionsWorkComponent {
  work$!: Observable<WorkContent>;

  constructor(private content: ContentService) {
    this.work$ = this.content.getWork('productions');
  }
}
