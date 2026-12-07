import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-form-title',
  templateUrl: './form-title.html',
})
export class FormTitle {
  readonly title = input.required<string>();
}
