import { Component } from '@angular/core';
import {
  statusTokens,
  uiClasses,
  type StatusKey,
} from './core/theme';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly ui = uiClasses;
  protected readonly statuses = Object.entries(statusTokens) as [
    StatusKey,
    (typeof statusTokens)[StatusKey],
  ][];
}
