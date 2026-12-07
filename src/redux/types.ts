
export type Level = 'full' | 'half' | 'low' | 'empty';

export type Status = 'toBuy' | 'inPantry';

export type ShoppingItem = {
  id: string;
  name: string;
  quantity: number;
  purchased: boolean;
  status: Status;
  level: Level;
};


export type ShoppingState = {
  items: ShoppingItem[];
};