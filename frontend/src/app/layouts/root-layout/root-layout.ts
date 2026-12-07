import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../partials/header/header';
import { Footer } from '../partials/footer/footer';

@Component({
  imports: [Header, RouterOutlet, Footer],
  selector: 'app-root-layout',
  templateUrl: './root-layout.html',
})
export class RootLayout {}
