import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { Storage } from '@ionic/storage-angular';
import { Drivers } from '@ionic/storage';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    {
      provide: Storage,
      useFactory: async () => {
        const storage = new Storage({
          name: '__avisosdb',
          driverOrder: [Drivers.IndexedDB, Drivers.LocalStorage]
        });
        await storage.create();
        return storage;
      }
    }
  ],
}).catch(err => console.error('Error al iniciar la aplicación:', err));