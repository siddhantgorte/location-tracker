import Joi from "joi";

import BaseDto from "../../common/dto/src/common/dto/base.dto.js";
import type { LocationPayload } from "./location.types.js";

class LocationDto extends BaseDto<LocationPayload> {
    static schema = Joi.object({
    latitude: Joi.number()
      .min(-90)
      .max(90)
      .required(),

    longitude: Joi.number()
      .min(-180)
      .max(180)
      .required(),

    accuracy: Joi.number().min(0).optional(),

    timestamp: Joi.number().required(),
  });
}

export default LocationDto;