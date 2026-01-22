import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators'; // <--- Import MAP
import { User } from './user.model';

@Injectable({
  providedIn: 'root'
})
export class HttpclientService {

  constructor(private http: HttpClient) { }

  getUsersRemotely(): Observable<User[]> {
    return this.http.get<User[]>('https://jsonplaceholder.typicode.com/users').pipe(
      map(users => users.map(user => ({
        ...user,
        // TRANSFORM: Generate a cool avatar based on their User ID
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`
      })))
    );
  }

  getPostsRemotely(): Observable<any[]> {
    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts');
  }
}
