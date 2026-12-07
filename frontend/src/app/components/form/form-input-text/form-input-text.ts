import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { InputTextModule } from 'primeng/inputtext';
import { LabelModule } from 'primeng/label';
import { Message } from 'primeng/message';
@Component({
  imports: [FormField, Message, InputTextModule, LabelModule],
  selector: 'app-form-input-text',
  templateUrl: './form-input-text.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.show-errors]': 'showErrors()',
  },
  styleUrl: './form-input-text.css',
})
export class FormInputText {
  readonly label = input.required<string>();
  readonly inputId = input.required<string>();
  readonly type = input<'text' | 'email' | 'password'>('text');
  readonly placeholder = input<string>('');
  readonly field = input.required<FieldTree<string>>();

  protected readonly errorId = computed(() => `${this.inputId()}-error`);
  protected readonly showErrors = computed(() => {
    const state = this.field()();
    return state.touched() && state.invalid();
  });
}
