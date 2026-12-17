import { Component, input } from '@angular/core';
import { Photo } from '../content.service';

/**
 * A rounded photo frame that fills whatever size its parent gives it
 * (set aspect ratio / grid span via classes on <app-photo-frame>).
 * Shows the photo when `src` is set, otherwise a themed placeholder.
 * Colours come from the section theme variables (--accent, --border, ...).
 */
@Component({
  selector: 'app-photo-frame',
  standalone: true,
  template: `
    @if (photo().src) {
      <img [src]="photo().src" [alt]="photo().alt" loading="lazy" decoding="async" />
    } @else {
      <div class="placeholder" role="img" [attr.aria-label]="photo().alt || 'Photo coming soon'">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
      </div>
    }
    @if (photo().caption) {
      <span class="caption">{{ photo().caption }}</span>
    }
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      border-radius: 0.75rem;
      border: 1px solid var(--border);
      background: color-mix(in srgb, var(--surface) 40%, transparent);
    }

    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .placeholder {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: color-mix(in srgb, var(--accent) 55%, transparent);
      background:
        radial-gradient(ellipse 70% 60% at 50% 40%, color-mix(in srgb, var(--accent) 7%, transparent), transparent),
        repeating-linear-gradient(135deg, transparent 0 14px, color-mix(in srgb, var(--accent) 4%, transparent) 14px 15px);
    }

    .caption {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 1.5rem 1rem 0.75rem;
      font-size: 0.6875rem;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text);
      background: linear-gradient(to top, rgba(0, 0, 0, 0.55), transparent);
    }
  `],
})
export class PhotoFrameComponent {
  readonly photo = input.required<Photo>();
}
