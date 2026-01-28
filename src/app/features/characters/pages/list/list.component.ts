import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


import {
  BehaviorSubject,
  combineLatest,
  debounceTime,
  map,
  Observable,
  switchMap
} from 'rxjs';

import { CharactersService } from '../../services/characters.service';
import { Character } from '../../models/character.model';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLinkActive, RouterLink,RouterModule],
  templateUrl: './list.component.html',
})
export class ListComponent {


  page = 1;
  hasNext = true;


  private search$ = new BehaviorSubject<string>('');
  private status$ = new BehaviorSubject<string>('');
  private species$ = new BehaviorSubject<string>('');
  private page$ = new BehaviorSubject<number>(1);


  characters$!: Observable<Character[]>;

  loading = false;
  error = false;

  constructor(
    private charactersService: CharactersService
  ) {
    this.initStream();
  }

  private initStream(): void {

    this.characters$ = combineLatest([
      this.search$.pipe(debounceTime(300)),
      this.status$,
      this.species$,
      this.page$
    ]).pipe(

      switchMap(([search, status, species, page]) => {

        this.loading = true;
        this.error = false;

        return this.charactersService
          .getCharacters(page)
          .pipe(

            map((res: any) => {

              this.hasNext = !!res.info?.next;

              let data: Character[] = res.results ?? res;

              if (search) {
                data = data.filter(c =>
                  c.name.toLowerCase().includes(search.toLowerCase())
                );
              }

              if (status) {
                data = data.filter(c => c.status === status);
              }

              if (species) {
                data = data.filter(c => c.species === species);
              }

              this.loading = false;

              return data;
            })
          );
      })
    );
  }


  onSearch(value: string): void {
    this.search$.next(value);
  }

  onStatus(value: string): void {
    this.status$.next(value);
  }

  onSpecies(value: string): void {
    this.species$.next(value);
  }

  nextPage(): void {
    if (this.hasNext) {
      this.page++;
      this.page$.next(this.page);
    }
  }

  prevPage(): void {
    if (this.page > 1) {
      this.page--;
      this.page$.next(this.page);
    }
  }
}
