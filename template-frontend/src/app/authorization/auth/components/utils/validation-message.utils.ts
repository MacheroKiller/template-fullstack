import { FormGroup } from '@angular/forms';
import { ErrorMessage } from '../enums/error-message.enum';

export const ValidateForm = (
  formGroup: FormGroup,
  controlName: string
): string | null => {
  const control = formGroup.get(controlName);

  if (!control || !control.touched || control.valid) return null;
  if (control?.hasError('email')) return ErrorMessage.INVALID_EMAIL;
  if (control?.hasError('minlength') && controlName === 'password') return ErrorMessage.MIN_LENGTH_PASSWORD;
  if (control?.hasError('minlength') && controlName === 'username') return ErrorMessage.MIN_LENGTH_USER;
  if (control?.invalid) return ErrorMessage.EMPTY_FIELD;

  return null;
};
