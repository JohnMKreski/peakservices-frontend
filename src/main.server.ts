import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// Pass the server BootstrapContext so Angular can create the correct (server) platform
const bootstrap = (context: any) =>
	bootstrapApplication(AppComponent, config, context);

export default bootstrap;
