import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './user/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseUrl = 'http://localhost:8080/users';

  constructor(private http: HttpClient) {}

  // CREATE
  saveUser(user: User): Observable<User> {
    return this.http.post<User>(this.baseUrl, user);
  }
  
  // READ
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('http://localhost:8080/users');
  }

  // UPDATE  ✅ REQUIRED FOR YOUR ERROR
  updateUser(user: User): Observable<User> {
    return this.http.put<User>(
      `${this.baseUrl}/${user.id}`,
      user
    );
  }

  // DELETE
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/${id}`
    );
  }
}
