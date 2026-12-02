import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import { alertCircleOutline, search, shuffle, sparkles, sparklesOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  standalone: false,
})
export class TabsPage {
  constructor() {
    addIcons({ alertCircleOutline, search, shuffle, sparkles, sparklesOutline });
  }
}
