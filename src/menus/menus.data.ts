
export class Menu {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
}

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวผัดหมู',
    shop: 'ร้านป้าส้ม',
    category: 'rice',
    price: 45,
    spicyLevel: 1,
  },
  {
    id: 2,
    name: 'ก๋วยเตี๋ยวหมู',
    shop: 'ร้านลุงแดง',
    category: 'noodle',
    price: 50,
    spicyLevel: 3,
  },
  {
    id: 3,
    name: 'ชาเย็น',
    shop: 'ร้านเครื่องดื่ม',
    category: 'drink',
    price: 25,
    spicyLevel: 0,
  },
  {
    id: 4,
    name: 'บัวลอย',
    shop: 'ร้านขนมหวาน',
    category: 'dessert',
    price: 35,
    spicyLevel: 0,
  },
];
