import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { SignInDto } from '../dto/sign-in.dto.js';

// Reproduit le ValidationPipe : transformation, puis validation
async function validateDto(plain: object) {
  const dto = plainToInstance(SignInDto, plain);
  const errors = await validate(dto);
  return { dto, invalidFields: errors.map((e) => e.property) };
}

describe('SignInDto', () => {
  const valid = { email: 'test@mail.com', password: 'password' };

  it('should accept a valid payload', async () => {
    const { invalidFields } = await validateDto(valid);

    expect(invalidFields).toEqual([]);
  });

  it('should trim and lowercase the email', async () => {
    const { dto, invalidFields } = await validateDto({
      ...valid,
      email: '  TEST@Mail.com ',
    });

    expect(dto.email).toBe('test@mail.com');
    expect(invalidFields).toEqual([]);
  });

  it('should accept an email of exactly 100 characters', async () => {
    const email = `${'a'.repeat(64)}@${'b'.repeat(31)}.com`;

    expect(email).toHaveLength(100);

    const { invalidFields } = await validateDto({ ...valid, email });

    expect(invalidFields).toEqual([]);
  });

  it('should reject an email longer than 100 characters', async () => {
    const email = `${'a'.repeat(64)}@${'b'.repeat(32)}.com`;

    expect(email).toHaveLength(101);

    const { invalidFields } = await validateDto({ ...valid, email });

    expect(invalidFields).toEqual(['email']);
  });

  it('should reject a missing password', async () => {
    const { invalidFields } = await validateDto({ email: valid.email });
    expect(invalidFields).toEqual(['password']);
  });

  // Table de cas : un test par ligne, même structure
  it.each([
    {
      case: 'invalid email',
      payload: { ...valid, email: 'not-an-email' },
      field: 'email',
    },
    {
      case: 'empty password',
      payload: { ...valid, password: '' },
      field: 'password',
    },
    {
      case: 'password > 128 chars',
      payload: { ...valid, password: 'a'.repeat(129) },
      field: 'password',
    },
    {
      case: 'non-string email',
      payload: { ...valid, email: 42 },
      field: 'email',
    },
  ])('should reject $case', async ({ payload, field }) => {
    const { invalidFields } = await validateDto(payload);

    expect(invalidFields).toEqual([field]);
  });
});
