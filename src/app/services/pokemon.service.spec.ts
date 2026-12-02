import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Pokemon } from '../models/pokemon.model';
import { PokemonService } from './pokemon.service';

describe('PokemonService', () => {
  let service: PokemonService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PokemonService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('sorteia ids entre 1 e 100', () => {
    for (let i = 0; i < 500; i++) {
      const id = service.sortearId();
      expect(Number.isInteger(id)).toBe(true);
      expect(id).toBeGreaterThanOrEqual(1);
      expect(id).toBeLessThanOrEqual(100);
    }
  });

  it('consulta a PokéAPI e converte o peso para kg', () => {
    let resultado: Pokemon | undefined;

    service.buscarPorId(25).subscribe((pokemon) => (resultado = pokemon));

    const req = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/25');
    expect(req.request.method).toBe('GET');
    req.flush({
      id: 25,
      name: 'pikachu',
      weight: 60,
      sprites: { front_default: 'https://exemplo.com/25.png' },
    });

    expect(resultado).toEqual({
      id: 25,
      nome: 'pikachu',
      pesoKg: 6,
      imagem: 'https://exemplo.com/25.png',
    });
  });
});
