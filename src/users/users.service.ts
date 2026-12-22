import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { hash } from 'bcryptjs';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';
import { User, UserDocument } from './schemas/user.schema.js';

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async register(createUserDto: CreateUserDto): Promise<RegisteredUser> {
    const name = createUserDto.name.trim();
    const email = createUserDto.email.trim().toLowerCase();
    const existingUser = await this.userModel.exists({ email });

    if (existingUser) {
      throw new ConflictException('Email is already registered');
    }

    const password = await hash(createUserDto.password, 10);
    let user: UserDocument;

    try {
      user = await this.userModel.create({ name, email, password });
    } catch (error) {
      if (isDuplicateEmailError(error)) {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
    };
  }
}

function isDuplicateEmailError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return false;
  }

  if (error.code !== 11000) {
    return false;
  }

  const keyPattern = 'keyPattern' in error ? error.keyPattern : undefined;
  const keyValue = 'keyValue' in error ? error.keyValue : undefined;

  return (
    (typeof keyPattern === 'object' &&
      keyPattern !== null &&
      'email' in keyPattern) ||
    (typeof keyValue === 'object' && keyValue !== null && 'email' in keyValue)
  );
}
