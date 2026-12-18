import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
   imports: [RouterOutlet, RouterLink],
  selector: 'app-ngrx-home',
  styleUrl: './ngrx-home.scss',
  templateUrl: './ngrx-home.html',
})
export class NgrxHome {}
