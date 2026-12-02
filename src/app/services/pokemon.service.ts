import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Pokemon, PokemonApiResponse } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  sortearId(min = 1, max = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  buscarPorId(id: number): Observable<Pokemon> {
    return this.http
      .get<PokemonApiResponse>(`${this.apiUrl}/${id}`)
      .pipe(map((resposta) => this.converter(resposta)));
  }

  buscarAleatorio(): Observable<Pokemon> {
    return this.buscarPorId(this.sortearId());
  }

  mensagemDeErro(erro: unknown): string {
    if (erro instanceof HttpErrorResponse && erro.status === 0) {
      return 'Sem conexão com a internet. Verifique sua rede e tente novamente.';
    }
    if (erro instanceof HttpErrorResponse && erro.status === 404) {
      return 'Pokémon não encontrado. Tente buscar outro.';
    }
    return 'Não foi possível carregar o Pokémon agora. Tente novamente em instantes.';
  }

  private converter(resposta: PokemonApiResponse): Pokemon {
    return {
      id: resposta.id,
      nome: resposta.name,
      pesoKg: resposta.weight / 10,
      imagem: resposta.sprites.front_default,
    };
  }
}
