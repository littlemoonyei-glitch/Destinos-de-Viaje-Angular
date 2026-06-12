import { Component, Inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { APP_CONFIG } from '../tokens/app-config.token';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html'
})
export class HomeComponent {

  constructor(
    @Inject(APP_CONFIG)
    public config: string
  ) {}

}