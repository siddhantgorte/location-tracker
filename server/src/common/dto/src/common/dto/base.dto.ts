import Joi, { type ObjectSchema } from "joi";

abstract class BaseDto<T> {
  static schema: ObjectSchema;

  static validate<T>(this: { schema: ObjectSchema }, data: unknown) {
    const { error, value } = this.schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return {
        errors: error.details.map((detail) => detail.message),
        value: null,
      };
    }

    return {
      errors: null,
      value: value as T,
    };
  }
}

export default BaseDto;