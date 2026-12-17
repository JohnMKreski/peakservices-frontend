import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';

export interface Content {
  title: string;
  paragraphs: string[];
  /** When true, indicates a placeholder was used because the JSON could not be loaded. */
  fallback?: boolean;
  /** Optional list of short highlights to render as bullets. */
  highlights?: string[];
}

export interface ServicesCategory {
  name: string;
  items: string[];
}

export interface ServicesExperience {
  role: string;
  company: string;
  bullets: string[];
}

export interface ServicesPackage {
  name: string;
  summary: string;
  startingPrice?: number | null;
}

export interface ServicesContent {
  title: string;
  intro?: string;
  categories: ServicesCategory[];
  experience?: ServicesExperience[];
  packages?: ServicesPackage[];
  cta?: string;
  /** When true, indicates a placeholder was used because the JSON could not be loaded. */
  fallback?: boolean;
}

export interface WorkExample {
  name: string;
  summary?: string;
  bullets?: string[];
}

export interface WorkProcessStep {
  name: string;
  summary: string;
}

export interface WorkContent {
  title: string;
  intro?: string;
  /** Optional additional paragraph(s) beyond intro. */
  details?: string[];
  examples?: WorkExample[];
  focusAreas?: string[];
  process?: WorkProcessStep[];
  cta?: string;
  /** When true, indicates a placeholder was used because the JSON could not be loaded. */
  fallback?: boolean;
}

/** A photo for a frame. Leave `src` empty to show a placeholder. */
export interface Photo {
  src?: string;
  alt: string;
  caption?: string;
}

export interface GeekPillar {
  name: string;
  description: string;
}

export interface GeekServiceGroup {
  name: string;
  items: string[];
}

export interface GeekSoftwareTier {
  name: string;
  description: string;
}

export interface GeekExperience {
  role: string;
  company: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  context: string;
}

export interface GeekPageContent {
  hero: { headline: string; subheadline: string; cta: string; };
  pillars: GeekPillar[];
  services: GeekServiceGroup[];
  softwareTiers: GeekSoftwareTier[];
  softwareNote: string;
  testimonials: Testimonial[];
  experience: GeekExperience[];
  contact: { prompt: string; cta: string; };
  heroImage?: Photo;
  gallery?: Photo[];
  fallback?: boolean;
}

export interface BeatsEventType {
  name: string;
  description: string;
}

export interface BeatsTier {
  name: string;
  description: string;
}

export interface BeatsExperience {
  role: string;
  company: string;
  description: string;
}

export interface BeatsPageContent {
  hero: { headline: string; subheadline: string; cta: string; };
  eventTypes: BeatsEventType[];
  included: { provided: string[]; clientProvides: string[]; note: string; };
  tiers: BeatsTier[];
  addons: string;
  testimonials: Testimonial[];
  experience: BeatsExperience[];
  contact: { prompt: string; cta: string; };
  heroImage?: Photo;
  gallery?: Photo[];
  fallback?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ContentService {
  constructor(private http: HttpClient) {}

  get(section: 'geek' | 'productions', page: 'about' | 'services' | 'work'): Observable<Content> {
    const url = `/content/${section}/${page}.json`;
    return this.http.get<Content>(url).pipe(
      catchError(() =>
        of({
          title: 'Content unavailable',
          paragraphs: [
            'We could not load this page content. Please try again later or contact support.',
          ],
          fallback: true,
        } satisfies Content),
      ),
      shareReplay(1),
    );
  }

  /** Load landing content for a section, e.g. /content/geek/index.json */
  getLanding(section: 'geek' | 'productions'): Observable<Content> {
    const url = `/content/${section}/index.json`;
    return this.http.get<Content>(url).pipe(
      catchError(() =>
        of({
          title: 'Content unavailable',
          paragraphs: [
            'We could not load this page content. Please try again later or contact support.',
          ],
          fallback: true,
        } satisfies Content),
      ),
      shareReplay(1),
    );
  }

  /** Load structured services content. Supports either direct shape or { services: ... } wrapper. */
  getServices(section: 'geek' | 'productions'): Observable<ServicesContent> {
    const url = `/content/${section}/services.json`;
    return this.http.get<any>(url).pipe(
      map((res) => (res && typeof res === 'object' && 'services' in res ? res.services : res) as ServicesContent),
      catchError(() =>
        of({
          title: 'Services',
          intro: 'We could not load the services content. Please try again later or contact support.',
          categories: [],
          cta: '',
          fallback: true,
        } satisfies ServicesContent),
      ),
      shareReplay(1),
    );
  }

  getGeekPage(): Observable<GeekPageContent> {
    return this.http.get<GeekPageContent>('/content/geek/page.json').pipe(
      catchError(() =>
        of({
          hero: { headline: 'Content unavailable', subheadline: '', cta: 'Get in Touch' },
          pillars: [],
          services: [],
          softwareTiers: [],
          softwareNote: '',
          testimonials: [],
          experience: [],
          contact: { prompt: '', cta: 'Get in Touch' },
          fallback: true,
        } satisfies GeekPageContent),
      ),
      shareReplay(1),
    );
  }

  getBeatsPage(): Observable<BeatsPageContent> {
    return this.http.get<BeatsPageContent>('/content/productions/page.json').pipe(
      catchError(() =>
        of({
          hero: { headline: 'Content unavailable', subheadline: '', cta: 'Book an Event' },
          eventTypes: [],
          included: { provided: [], clientProvides: [], note: '' },
          tiers: [],
          addons: '',
          testimonials: [],
          experience: [],
          contact: { prompt: '', cta: 'Book an Event' },
          fallback: true,
        } satisfies BeatsPageContent),
      ),
      shareReplay(1),
    );
  }

  /** Load structured work content. Supports either direct shape or { work: ... } wrapper. */
  getWork(section: 'geek' | 'productions'): Observable<WorkContent> {
    const url = `/content/${section}/work.json`;
    return this.http.get<any>(url).pipe(
      map((res) => (res && typeof res === 'object' && 'work' in res ? res.work : res) as WorkContent),
      catchError(() =>
        of({
          title: 'Work',
          intro: 'We could not load the work content. Please try again later or contact support.',
          examples: [],
          focusAreas: [],
          process: [],
          cta: '',
          fallback: true,
        } satisfies WorkContent),
      ),
      shareReplay(1),
    );
  }
}
