import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { RootComponent } from './app/root/root.component';

bootstrapApplication(RootComponent, {
  providers: [provideHttpClient()]
});
