import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CharactersService {

  private readonly apiUrl = '/api/characters';

  constructor(private http: HttpClient) {}

  getCharacters(page: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}`);
  }

  getById(id: number): Observable<any> {

    return this.http
      .get<any>(`${this.apiUrl}/${id}`)
      .pipe(

        map(response => ({
          ...response,

          location: {
            name: response.location
          },

          episode: JSON.parse(response.episodes)
        }))
      );
  }
}
