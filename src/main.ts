import 'zone.js'; 
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { importProvidersFrom } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';


bootstrapApplication(App,{// Importing the main App component

providers: [// Importing necessary providers
    provideHttpClient(withInterceptorsFromDi())
  ]

})
  .catch((err) => console.error(err));
