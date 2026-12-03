import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-child-routing',
  styleUrl: './child-routing.scss',
  templateUrl: './child-routing.html',
})
export class ChildRouting {

  _router = inject(Router);

  navigateWithID() {
    this._router.navigate(['/child/contact', 2]);
  }

  navigateWithQueryParams() {

    this._router.navigate(['/child/review', 2, 3], {
      queryParams: {
        sort: true,
        displayOn: ['mobile', 'laptop']
      }
    });

  }

  navigateInRoutlet() {

    this._router.navigate([
      '/child',
      { outlets: { sidebar: ['/review', 2, 5] } }
    ]);

  }

navigateWithParam(){
  this._router.navigate([
      '/child', 2, 3, 'about'
    ]);
}

}
