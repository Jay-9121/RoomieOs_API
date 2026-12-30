import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { CreateUserDto } from './create-user.dto.js';

describe('CreateUserDto validation', () => {
  const validationPipe = new ValidationPipe({
    transform: true,
    whitelist: true,
  });
  const metadata = {
    type: 'body' as const,
    metatype: CreateUserDto,
  };

  it('normalizes valid fields and strips unknown properties', async () => {
    await expect(
      validationPipe.transform(
        {
          name: ' Alex ',
          email: ' ALEX@Example.com ',
          password: 'password123',
          isAdmin: true,
        },
        metadata,
      ),
    ).resolves.toEqual({
      name: 'Alex',
      email: 'alex@example.com',
      password: 'password123',
    });
  });

  it('rejects invalid email and short passwords', async () => {
    await expect(
      validationPipe.transform(
        {
          name: 'Alex',
          email: 'not-an-email',
          password: 'short',
        },
        metadata,
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
