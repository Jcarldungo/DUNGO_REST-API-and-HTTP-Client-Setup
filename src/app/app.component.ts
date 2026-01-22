import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpclientService } from './httpclient.service';
import { User } from './user.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ng-httpclient-demo';
  httpusers: User[] = [];
  httpposts: any[] = [];

  constructor(private httpclientList: HttpclientService) {
    this.httpclientList.getUsersRemotely().subscribe((data: User[]) => {
      this.httpusers = data;
    });

    this.httpclientList.getPostsRemotely().subscribe((data: any[]) => {
      this.httpposts = data.slice(0, 5);
    });
  }
}
