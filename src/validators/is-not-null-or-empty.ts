import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

export function IsNotNullOrEmpty(
  type: 'string' | 'number' | 'array' = 'string',
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isNotNullOrEmpty',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any) {
          if (value === undefined) {
            return true; // allow undefined values
          }
          if (value === undefined) {
            return true; // allow undefined values
          }
          if (type === 'string') {
            return (
              value !== null &&
              typeof value === 'string' &&
              value.trim().length > 0
            );
          } else if (type === 'number') {
            return value !== null && typeof value === 'number';
          } else if (type === 'array') {
            return Array.isArray(value) && value.length > 0;
          }
          return false;
        },
        defaultMessage(args: ValidationArguments) {
          const isValueExists = args.value !== null && args.value;
          const isEmptyString =
            typeof args.value === 'string' && args.value.trim() === '';
          const isNullOrEmptyArray =
            Array.isArray(args.value) && args.value.length === 0;
          const isNullNumber =
            typeof args.value === 'number' && args.value === null;

          if (
            !isValueExists ||
            isEmptyString ||
            isNullOrEmptyArray ||
            isNullNumber
          ) {
            return `${args.property} is required`;
          }

          return `${args.property} must be a ${type}`;
        },
      },
    });
  };
}
