import { Component, inject, OnInit, signal } from '@angular/core';
import { ResourcesService } from '../../Services/resources-service';
import { USERS } from '../../HelperFiles/interfaces';

@Component({
  imports: [],
  selector: 'app-resource',
  styleUrl: './resource.scss',
  templateUrl: './resource.html',
})
export class Resource implements OnInit {
  apiService = inject(ResourcesService);
  users = signal<USERS[]>([]);
  total = 0;

  resource : any;

  ngOnInit(): void {
    // this.apiService.getAllusers().subscribe((data) =>{
    //   this.users.set(data);
    // })

   this.resource = this.apiService.rxResourceData;
  this.total = this.resource.value().length;

   // this.resource = this.apiService.resourceData;

  }
}
