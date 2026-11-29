import { Component, inject, OnInit } from '@angular/core';
import { About } from '../about/about';
import { Home } from '../home/home';
import { Contact } from '../contact/contact';
import { Reviews } from '../reviews/reviews';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { User } from '../../user/user';

@Component({
  imports: [About, Home, Contact, Reviews, RouterLink, RouterLinkActive, RouterOutlet, User],
  selector: 'app-main',
  styleUrl: './main.scss',
  templateUrl: './main.html',
})
export class Main implements OnInit {

  _router = inject(Router);
  _activated_route = inject(ActivatedRoute);

  navigate() {
    this._router.navigate(['/routing'], {
      queryParams: {
        display: ["laptop", "mobile"],
        pages: 3
      },
      fragment: 'login'
    })
  }


  ngOnInit(): void {
    this._activated_route.fragment.subscribe(page => {
      
    })
  }

}
