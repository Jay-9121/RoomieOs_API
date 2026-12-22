import { ConflictException } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { hash } from 'bcryptjs';
import { User } from './schemas/user.schema.js';
import { UsersService } from './users.service.js';

vi.mock('bcryptjs', () => ({
  hash: vi.fn().mockResolvedValue('hashed-password'),
}));

describe('UsersService', () => {
  let service: UsersService;
  const userModel = {
    exists: vi.fn(),
    create: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getModelToken(User.name), useValue: userModel },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('normalizes registration details, hashes the password and omits it from output', async () => {
    userModel.exists.mockResolvedValue(null);
    userModel.create.mockResolvedValue({
      _id: { toString: () => 'user-id' },
      name: 'Alex',
      email: 'alex@example.com',
      password: 'hashed-password',
    });

    await expect(
      service.register({
        name: ' Alex ',
        email: ' ALEX@Example.com ',
        password: 'password123',
      }),
    ).resolves.toEqual({
      id: 'user-id',
      name: 'Alex',
      email: 'alex@example.com',
    });

    expect(userModel.exists).toHaveBeenCalledWith({
      email: 'alex@example.com',
    });
    expect(hash).toHaveBeenCalledWith('password123', 10);
    expect(userModel.create).toHaveBeenCalledWith({
      name: 'Alex',
      email: 'alex@example.com',
      password: 'hashed-password',
    });
  });

  it('rejects an email that is already registered', async () => {
    userModel.exists.mockResolvedValue({ _id: 'existing-user' });

    await expect(
      service.register({
        name: 'Alex',
        email: 'alex@example.com',
        password: 'password123',
      }),
    ).rejects.toBeInstanceOf(ConflictException);

    expect(userModel.create).not.toHaveBeenCalled();
  });
});
