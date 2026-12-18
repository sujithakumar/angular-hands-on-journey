import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools'
import { counterReducer } from './NgRx/Counter-Ex/store/counter.reducer';
import { todoReducer } from './NgRx/TODO/Store/todos.reducer';
import { todoEffects } from './NgRx/TODO/Store/todos.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled',
      }),
    ),
    provideClientHydration(),
    provideHttpClient(),
    provideStore(
      {
        counter: counterReducer,
        todos: todoReducer
      },
    ),
    provideEffects(
      [todoEffects]
    ),
    provideStoreDevtools(
      {
        maxAge: 25,
        logOnly: false
      }
    )
  ],
};
