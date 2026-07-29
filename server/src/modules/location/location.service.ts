import { publishMessage } from "../kafka/kafka.producer.js";
import { KAFKA_TOPICS } from "../kafka/topics.js";

import type { LocationPayload } from "./location.types.js";
import Location from "./location.model.js";
import CurrentLocation from "./current-location.model.js";
import {
  getCachedLocation,
  setCachedLocation,
} from "./location.cache.js";

import {
  isSameLocation,
} from "./location.utils.js";


export const getCurrentLocations = async () => {
  return await CurrentLocation.find().lean();
};
export const updateCurrentLocation = async (
  location: LocationPayload & { userId: string }
) => {
  await CurrentLocation.findOneAndUpdate(
    {
      userId: location.userId,
    },
    location,
    {
      upsert: true,
      new: true,
    }
  );
};
export const saveLocation = async (location: {
  userId: string;
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}) => {
  const doc = await Location.create(location);
};

export const removeCurrentLocation = async (userId: string) => {
  await CurrentLocation.deleteOne({ userId });
};

export const processLocationUpdate = async (
  userId: string,
  location: LocationPayload
) => {


  const previousLocation =
    getCachedLocation(userId);


  if (
    previousLocation &&
    isSameLocation(
      previousLocation,
      location
    )
  ) {

    console.log(
      "⏭ Duplicate location ignored"
    );

    return;
  }


  setCachedLocation(
    userId,
    location
  );


  await publishMessage(
    KAFKA_TOPICS.LOCATION_UPDATES,
    {
      userId,
      ...location,
    }
  );


  console.log(
    "📍 Location event published."
  );
};