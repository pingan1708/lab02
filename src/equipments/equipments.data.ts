export class Equipment {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
}

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon Camera',
    type: 'camera',
    status: 'available',
    pricePerDay: 500,
    year: 2565,
  },
  {
    id: 2,
    name: 'Dell Laptop',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 300,
    year: 2564,
  },
  {
    id: 3,
    name: 'Temperature Sensor',
    type: 'sensor',
    status: 'available',
    pricePerDay: 100,
    year: 2566,
  },
  {
    id: 4,
    name: 'Epson Projector',
    type: 'projector',
    status: 'repair',
    pricePerDay: 400,
    year: 2563,
  },
];