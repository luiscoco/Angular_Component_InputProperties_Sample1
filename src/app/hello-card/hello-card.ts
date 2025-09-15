import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-hello-card',
  template: `<p>Hola desde el componente Hijo, {{ name() }}!</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelloCardComponent {
  name = input('invitado');
}
