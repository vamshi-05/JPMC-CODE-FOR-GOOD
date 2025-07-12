import * as turf from '@turf/turf';

const startCoord = [12.930906, 77.687774];
const endCoord = [12.933396, 77.690469];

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