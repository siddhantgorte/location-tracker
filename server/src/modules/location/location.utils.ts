import type { LocationPayload } from "./location.types.js";


const LOCATION_THRESHOLD = 0.00001;


export const isSameLocation = (
  oldLocation: LocationPayload,
  newLocation: LocationPayload
) => {

  const latDiff = Math.abs(
    oldLocation.latitude -
    newLocation.latitude
  );

  const lngDiff = Math.abs(
    oldLocation.longitude -
    newLocation.longitude
  );


  return (
    latDiff < LOCATION_THRESHOLD &&
    lngDiff < LOCATION_THRESHOLD
  );
};