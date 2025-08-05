import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User } from '../models/user.model';

export interface PaginatedUsers {
  users: User[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) { }

  // Get users with pagination
  getUsers(page: number = 1, limit: number = 5): Observable<PaginatedUsers> {
    const params = new HttpParams().set('_page', page).set('_limit', limit);
    return this.http.get<User[]>(this.apiUrl, { params, observe: 'response' })
      .pipe(
        map(response => ({
          users: response.body || [],
          total: Number(response.headers.get('X-Total-Count'))
        })),
        catchError(this.handleError)
      );
  }

  // Get all users (for email validation)
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  // Check email uniqueness
  checkEmailUniqueness(email: string, excludeUserId?: number): Observable<boolean> {
    return this.getAllUsers().pipe(
      map(users => {
        const existingUser = users.find(user => 
          user.email.toLowerCase() === email.toLowerCase() && 
          (!excludeUserId || user.id !== excludeUserId)
        );
        return !existingUser; // Return true if email is unique
      }),
      catchError(this.handleError)
    );
  }

  // Get user by ID
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Create new user
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user)
      .pipe(catchError(this.handleError));
  }

  // Update user (PUT - full update)
  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user)
      .pipe(catchError(this.handleError));
  }

  // Partial update user (PATCH)
  partialUpdateUser(id: number, updates: Partial<User>): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${id}`, updates)
      .pipe(catchError(this.handleError));
  }

  // Delete user
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      switch (error.status) {
        case 404:
          errorMessage = 'User not found';
          break;
        case 409:
          errorMessage = 'Email already exists';
          break;
        case 400:
          errorMessage = 'Invalid data provided';
          break;
        default:
          errorMessage = `Server error: ${error.status}`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
} 