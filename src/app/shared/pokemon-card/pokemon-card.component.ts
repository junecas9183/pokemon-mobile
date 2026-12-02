import { Component, Input } from '@angular/core';

import { Pokemon } from '../../models/pokemon.model';

@Component({
  selector: 'app-pokemon-card',
  templateUrl: './pokemon-card.component.html',
  styleUrls: ['./pokemon-card.component.scss'],
  standalone: false,
})
export class PokemonCardComponent {
  @Input({ required: true }) pokemon!: Pokemon;
}
