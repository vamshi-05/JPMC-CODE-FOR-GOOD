import * as turf from '@turf/turf';

const startCoord = [19.1299234, 72.872234];
const endCoord = [19.12995600, 72.8727322];

export function attendanceValidator(lat, long) {
  try {
    const imagePoint = turf.point([lat, long]);
    const pathLine = turf.lineString([startCoord, endCoord]);
    const bufferArea = turf.buffer(pathLine, 0.5, { units: 'kilometers' });
    const isValid = turf.booleanPointInPolygon(imagePoint, bufferArea);
    return isValid;

  } catch (error) {
    console.error('Geo error:', error);
  }
};