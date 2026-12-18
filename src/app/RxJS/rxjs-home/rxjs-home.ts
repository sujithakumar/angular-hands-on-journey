import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-rxjs-home',
  styleUrl: './rxjs-home.scss',
  templateUrl: './rxjs-home.html',
})
export class RxjsHome {


  title = inject(Title);
  ngOnInit(): void {
    this.title.setTitle( "RxJS - Mini Workbook");    
  }

}
