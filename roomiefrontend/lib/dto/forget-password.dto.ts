import { IsEmail } from "class-validator";

export class ForgetPasswordDto {
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";
}
