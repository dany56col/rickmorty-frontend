import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { Observable, switchMap } from 'rxjs';

import { CharactersService } from '../../services/characters.service';
import { Character } from '../../models/character.model';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail.component.html',
})
export class DetailComponent {

  character$!: Observable<Character>;

  constructor(
    private route: ActivatedRoute,
    private service: CharactersService
  ) {

    this.initStream();
  }

  private initStream(): void {

    this.character$ = this.route.paramMap.pipe(

      switchMap(params => {

        const id = Number(params.get('id'));

        return this.service.getById(id);

      })

    );
  }
}
