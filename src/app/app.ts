import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from './shared/components/nav-bar/nav-bar';
import { LangSwitcherComponent } from './shared/components/lang-switcher/lang-switcher';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavBarComponent, LangSwitcherComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
