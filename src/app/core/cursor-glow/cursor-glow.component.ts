import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, NgZone } from '@angular/core';

const GEEK_GREEN = '#48C353';
const BEATS_CYAN = '#06B6D4';

/**
 * A faint glow that follows the mouse, in the section's accent colour.
 *
 * Place it as the first child of an element with `isolation: isolate`: it sits
 * at z-index -1, so it shows above that element's background but behind the
 * content. Mouse-only (hidden on touch devices), never blocks clicks.
 *
 * `split`: blend from Geek green (left of the screen) to Beats cyan (right),
 * for the home splash where both choices sit side by side.
 */
@Component({
  selector: 'app-cursor-glow',
  standalone: true,
  template: '',
  styles: [`
    :host {
      --size: 220px;
      position: fixed;
      top: 0;
      left: 0;
      width: var(--size);
      height: var(--size);
      margin: calc(var(--size) / -2) 0 0 calc(var(--size) / -2);
      border-radius: 50%;
      pointer-events: none;
      z-index: -1;
      background: radial-gradient(
        circle,
        color-mix(in srgb, var(--glow-color, var(--accent)) 5%, transparent) 0%,
        transparent 70%
      );
      opacity: 0;
      transition: opacity 0.4s ease;
      will-change: transform;
    }

    :host(.visible) { opacity: 1; }

    @media (hover: none), (pointer: coarse) {
      :host { display: none; }
    }
  `],
})
export class CursorGlowComponent {
  readonly split = input(false);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

      // How quickly the glow catches up with the cursor each frame (1 = instantly).
      // Lower = more lag: 0.2 trails slightly, 0.08 lags noticeably, 0.04 drifts.
      const ease = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.05;

      let x = 0, y = 0;          // current glow position
      let tx = 0, ty = 0;        // cursor position
      let placed = false;
      let frame = 0;

      const render = () => {
        x += (tx - x) * ease;
        y += (ty - y) * ease;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        frame = Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(render) : 0;
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        tx = e.clientX;
        ty = e.clientY;
        if (!placed) { x = tx; y = ty; placed = true; }

        if (this.split()) {
          const cyan = Math.round((tx / window.innerWidth) * 100);
          el.style.setProperty('--glow-color', `color-mix(in srgb, ${BEATS_CYAN} ${cyan}%, ${GEEK_GREEN})`);
        }

        el.classList.add('visible');
        if (!frame) frame = requestAnimationFrame(render);
      };

      const onLeave = () => el.classList.remove('visible');

      // Outside Angular's zone: mouse moves shouldn't trigger change detection.
      zone.runOutsideAngular(() => {
        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('mouseleave', onLeave);
        window.addEventListener('blur', onLeave);
      });

      destroyRef.onDestroy(() => {
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('mouseleave', onLeave);
        window.removeEventListener('blur', onLeave);
        cancelAnimationFrame(frame);
      });
    });
  }
}
