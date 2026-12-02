import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';

import { SharedModule } from '../shared/shared.module';
import { OutroPokemonPageRoutingModule } from './outro-pokemon-routing.module';
import { OutroPokemonPage } from './outro-pokemon.page';

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, OutroPokemonPageRoutingModule],
  declarations: [OutroPokemonPage],
})
export class OutroPokemonPageModule {}
