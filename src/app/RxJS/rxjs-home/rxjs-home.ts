import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-rxjs-home',
  styleUrl: './rxjs-home.scss',
  templateUrl: './rxjs-home.html',
})
export class RxjsHome {}
