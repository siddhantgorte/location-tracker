import type { LocationPayload } from "./location.types.js";

const locationCache = new Map<
  string,
  LocationPayload
>();

export const getCachedLocation = (
  userId: string
) => {
  return locationCache.get(userId);
};


export const setCachedLocation = (
  userId: string,
  location: LocationPayload
) => {
  locationCache.set(userId, location);
};