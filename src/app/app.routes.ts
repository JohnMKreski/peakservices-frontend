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
				{
					path: 'about',
					loadComponent: () =>
						import('./pages/geek-about/geek-about.component').then(
							(m) => m.GeekAboutComponent,
						),
				},
				{
					path: 'services',
					loadComponent: () =>
						import('./pages/geek-services/geek-services.component').then(
							(m) => m.GeekServicesComponent,
						),
				},
				{
					path: 'work',
					loadComponent: () =>
						import('./pages/geek-work/geek-work.component').then(
							(m) => m.GeekWorkComponent,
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
			{
				path: 'mtsg',
				loadComponent: () =>
					import('./pages/mtsg-page/mtsg-page.component').then(
						(m) => m.MtsgPageComponent,
					),
			},
				{
					path: 'about',
					loadComponent: () =>
						import('./pages/productions-about/productions-about.component').then(
							(m) => m.ProductionsAboutComponent,
						),
				},
				{
					path: 'services',
					loadComponent: () =>
						import('./pages/productions-services/productions-services.component').then(
							(m) => m.ProductionsServicesComponent,
						),
				},
				{
					path: 'work',
					loadComponent: () =>
						import('./pages/productions-work/productions-work.component').then(
							(m) => m.ProductionsWorkComponent,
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
