import type { Request, Response, NextFunction } from "express";
import type Joi from "joi";

import ApiError from "../utils/api-error.js";

type DtoClass<T> = {
  schema: Joi.ObjectSchema;
  validate(data: unknown): {
    errors: string[] | null;
    value: T | null;
  };
};

const validate =
  <T>(Dto: DtoClass<T>) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const { errors, value } = Dto.validate(req.body);

    if (errors) {
      return next(new ApiError(400, "Validation failed", errors));
    }

    req.body = value;

    next();
  };

export default validate;