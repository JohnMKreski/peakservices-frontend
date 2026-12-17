import { Routes } from '@angular/router';
import { GeekLayoutComponent } from './layouts/geek-layout/geek-layout.component';
import { ProductionsLayoutComponent } from './layouts/productions-layout/productions-layout.component';

export const routes: Routes = [
	// Home route with no layout shell
	{
		path: '',
		pathMatch: 'full',
		loadComponent: () =>
			import('./pages/home-page/home-page.component').then(
				(m) => m.HomePageComponent,
			),
	},
	// Geek section using Geek layout
	{
		path: 'geek',
		component: GeekLayoutComponent,
		children: [
			{
				path: '',
				pathMatch: 'full',
				loadComponent: () =>
					import('./pages/geek-page/geek-page.component').then(
						(m) => m.GeekPageComponent,
					),
			},
		],
	},
	// Productions section using Productions layout
	{
		path: 'productions',
		component: ProductionsLayoutComponent,
		children: [
			{
				path: '',
				pathMatch: 'full',
				loadComponent: () =>
					import('./pages/productions-page/productions-page.component').then(
						(m) => m.ProductionsPageComponent,
					),
			},
		],
	},
	// Fallback
	{
		path: '**',
		loadComponent: () =>
			import('./pages/not-found/not-found.component').then(
				(m) => m.NotFoundComponent,
			),
	},
];
