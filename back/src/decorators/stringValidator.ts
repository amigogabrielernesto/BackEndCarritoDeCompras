import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

export function ownIsString(
  maxLength: number,
  validationOptions?: ValidationOptions,
) {
  return (object: any, propertyName: string) => {
    registerDecorator({
      name: 'IsString',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [maxLength],
      validator: {
        validate(value: any, args: ValidationArguments) {
          const [maxLength] = args.constraints;
          return (
            typeof value === 'string' &&
            value.length >= 3 &&
            value.length <= maxLength
          );
        },
        defaultMessage(args: ValidationArguments) {
          const [maxLength] = args.constraints;
          return `${
            args.property
          } must be a string with a maximum length of ${maxLength} characters.`;
        },
      },
    });
  };
}
