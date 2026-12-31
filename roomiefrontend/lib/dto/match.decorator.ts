import { registerDecorator, type ValidationOptions } from "class-validator";

export function Match(property: string, options?: ValidationOptions) {
  return (object: object, propertyName: string) =>
    registerDecorator({
      name: "match",
      target: object.constructor,
      propertyName,
      constraints: [property],
      options,
      validator: {
        validate: (value, args) =>
          value === (args?.object as Record<string, unknown>)[property],
      },
    });
}
