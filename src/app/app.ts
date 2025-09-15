import { Component, signal } from '@angular/core';
import { HelloCardComponent } from './hello-card/hello-card';

@Component({
  selector: 'app-root',
  imports: [HelloCardComponent],
  template: `
    <p>Hola desde el componente Padre1</p>
    <app-hello-card [name]="'María'">
    </app-hello-card>
    <p>Hola desde el componente Padre2</p>
    <app-hello-card>
    </app-hello-card>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myapp');
}
