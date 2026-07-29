import { Socket } from "socket.io";

import ApiError from "../../common/utils/api-error.js";
import LocationDto from "./location.dto.js";
import { processLocationUpdate } from "./location.service.js";
import type { LocationPayload } from "./location.types.js";

export const handleLocationUpdate = (socket: Socket) => {
  socket.on("location:update", async (payload) => {
    try {
      const { errors, value } =
        LocationDto.validate<LocationPayload>(payload);

      if (errors || !value) {
        throw ApiError.badRequest(errors?.join(", "));
      }

      await processLocationUpdate(socket.data.userId, value);
    } catch (error) {
      socket.emit("location:error", {
        message:
          error instanceof Error ? error.message : "Invalid location data",
      });
    }
  });
};