import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Category {
  _id: string;
  name: string;
  description?: string;
  image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/categories';

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.apiUrl);
  }

  addCategory(formData: FormData): Observable<Category> {
    return this.http.post<Category>(`${this.apiUrl}/add`, formData);
  }

  updateCategory(id: string, formData: FormData): Observable<Category> {
    return this.http.put<Category>(`${this.apiUrl}/${id}`, formData);
  }

  deleteCategory(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

