import { Component, inject } from '@angular/core';
import { RxjsService } from '../rxjs-service';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-ajax-operations',
  styleUrl: './ajax-operations.scss',
  templateUrl: './ajax-operations.html',
})
export class AjaxOperations {
  ajaxrequest = inject(RxjsService);
  posts: any;
  generatePosts() {
    this.ajaxrequest.getPosts().subscribe(x => {
      this.posts = x.response;
    })
  }
}
