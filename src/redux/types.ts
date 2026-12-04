export type ShoppingItem = {
    id: string;
    name: string;
    quantity: number;
    purchased: boolean;
};

export type ShoppingState = {
    items: ShoppingItem[];
}