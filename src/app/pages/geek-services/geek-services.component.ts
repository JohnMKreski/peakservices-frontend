import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { ContentService, ServicesContent } from '../../core/content.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-geek-services',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe],
  templateUrl: './geek-services.component.html'
})
export class GeekServicesComponent {
  services$!: Observable<ServicesContent>;

  constructor(private content: ContentService) {
    this.services$ = this.content.getServices('geek');
  }
}
