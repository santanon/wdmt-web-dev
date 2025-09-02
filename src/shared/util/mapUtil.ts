const deg2rad = (deg: string | number) => Number(deg) * (Math.PI / 180);
const round = (num: string | number) => {
  num = Number(num); // convert data to number
  const m = Number((Math.abs(num) * 100).toPrecision(2));
  return (Math.round(m) / 100) * Math.sign(num);
};

interface Position {
  lat: number;
  lng: number;
}

export const getDistance = (position1: Position, position2: Position) => {
  const R = 3958.8; // Radius of the earth in miles
  const dLat = deg2rad(position2.lat - position1.lat);
  const dLon = deg2rad(position2.lng - position1.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(position1.lat)) *
      Math.cos(deg2rad(position2.lat)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  const roundedNumber = round(d);
  return roundedNumber;
};
