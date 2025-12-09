import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Recipe } from '../models/recipe.model';

/**
 * Thin API client for backend integration.
 * Reads base URL from runtime window.__env.NG_APP_API_BASE or NG_APP_BACKEND_URL.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private get baseUrl(): string {
    const w: any = (globalThis as any);
    const env = (w && w.__env) || {};
    return (env.NG_APP_API_BASE || env.NG_APP_BACKEND_URL || '').toString().replace(/\/+$/, '');
  }

  constructor(private http: HttpClient) {}

  // PUBLIC_INTERFACE
  listRecipes(params?: { search?: string; cuisine?: string; type?: string }): Observable<Recipe[]> {
    /** Fetch list of recipes with optional query params for search/cuisine/type. */
    const url = `${this.baseUrl || ''}/recipes`.replace(/\/\//g, '/').replace(':/', '://');
    let httpParams = new HttpParams();
    if (params?.search) httpParams = httpParams.set('search', params.search);
    if (params?.cuisine) httpParams = httpParams.set('cuisine', params.cuisine);
    if (params?.type) httpParams = httpParams.set('type', params.type);

    return this.http.get<Recipe[]>(url, { params: httpParams }).pipe(
      map(arr => (Array.isArray(arr) ? arr : []))
    );
  }

  // PUBLIC_INTERFACE
  getRecipe(id: string): Observable<Recipe | undefined> {
    /** Fetch a single recipe by id. */
    const url = `${this.baseUrl || ''}/recipes/${encodeURIComponent(id)}`.replace(/\/\//g, '/').replace(':/', '://');
    return this.http.get<Recipe>(url);
  }
}
