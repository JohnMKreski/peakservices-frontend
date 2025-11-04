import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { ContentService, ServicesContent } from '../../core/content.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-productions-services',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe],
  templateUrl: './productions-services.component.html'
})
export class ProductionsServicesComponent {
  services$!: Observable<ServicesContent>;

  constructor(private content: ContentService) {
    this.services$ = this.content.getServices('productions');
  }
}
