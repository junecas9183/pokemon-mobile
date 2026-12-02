import { Component, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';

import { Pokemon } from '../models/pokemon.model';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-outro-pokemon',
  templateUrl: 'outro-pokemon.page.html',
  styleUrls: ['outro-pokemon.page.scss'],
  standalone: false,
})
export class OutroPokemonPage {
  private readonly pokemonService = inject(PokemonService);

  pokemon = signal<Pokemon | null>(null);
  carregando = signal(false);
  erro = signal<string | null>(null);

  buscarOutroPokemon(): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.pokemonService
      .buscarAleatorio()
      .pipe(finalize(() => this.carregando.set(false)))
      .subscribe({
        next: (pokemon) => this.pokemon.set(pokemon),
        error: (erro) => {
          this.pokemon.set(null);
          this.erro.set(this.pokemonService.mensagemDeErro(erro));
        },
      });
  }
}
