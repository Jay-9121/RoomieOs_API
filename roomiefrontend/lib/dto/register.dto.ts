import { IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";
import { Match } from "./match.decorator";

export class RegisterDto {
  @IsNotEmpty({ message: "Enter your full name." })
  name = "";

  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, {
    message: "Use at least one letter and one number.",
  })
  @MinLength(8, { message: "Use at least 8 characters." })
  password = "";

  @Match("password", { message: "Passwords don't match." })
  confirmPassword = "";
}
