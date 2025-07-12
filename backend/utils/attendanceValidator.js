import * as turf from '@turf/turf';

const startCoord = [77.5946, 12.9716];
const endCoord = [77.6016, 12.9776];

export function attendanceValidator(lat, long) {
  try {

    const imagePoint = turf.point([long, lat]);

    const pathLine = turf.lineString([startCoord, endCoord]);

    const bufferArea = turf.buffer(pathLine, 0.05, { units: 'kilometers' });

    const isValid = turf.booleanPointInPolygon(imagePoint, bufferArea);

    return isValid;

  } catch (error) {
    console.error('Geo error:', error);
  }
};
