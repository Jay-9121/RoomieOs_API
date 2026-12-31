import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDto {
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  @IsNotEmpty({ message: "Enter your password." })
  password = "";
}
