import { Level, ShoppingItem } from './types';


export const ADD_ITEM = 'ADD_ITEM';
export const EDIT_ITEM = 'EDIT_ITEM';
export const DELETE_ITEM = 'DELETE_ITEM';
export const TOGGLE_ITEM = 'TOGGLE_ITEM';
export const FINISH_SHOPPING = 'FINISH_SHOPPING';
export const SET_LEVEL = 'SET_LEVEL';


type AddItemAction = {
  type: typeof ADD_ITEM;
  payload: ShoppingItem;
};

type EditItemAction = {
  type: typeof EDIT_ITEM;
  payload: { id: string; name: string; quantity: number };
};

type DeleteItemAction = {
  type: typeof DELETE_ITEM;
  payload: string;
};

type ToggleItemAction = {
  type: typeof TOGGLE_ITEM;
  payload: string;
};

type FinishShoppingAction = {
  type: typeof FINISH_SHOPPING;
};

type SetLevelAction = {
  type: typeof SET_LEVEL;
  payload: { id: string; level: Level };
};


export type ShoppingAction =
  | AddItemAction
  | EditItemAction
  | DeleteItemAction
  | ToggleItemAction
  | FinishShoppingAction
  | SetLevelAction;


export const addItem = (name: string, quantity: number): AddItemAction => ({
  type: ADD_ITEM,
  payload: {
    id: Date.now().toString(),
    name: name,
    quantity: quantity,
    purchased: false,
    status: 'toBuy',
    level: 'full',
  },
});

export const editItem = (id: string, name: string, quantity: number): EditItemAction => ({
  type: EDIT_ITEM,
  payload: { id, name, quantity },
});

export const deleteItem = (id: string): DeleteItemAction => ({
  type: DELETE_ITEM,
  payload: id,
});

export const toggleItem = (id: string): ToggleItemAction => ({
  type: TOGGLE_ITEM,
  payload: id,
});

export const finishShopping = (): FinishShoppingAction => ({
  type: FINISH_SHOPPING,
});

export const setLevel = (id: string, level: Level): SetLevelAction => ({
  type: SET_LEVEL,
  payload: { id, level },
});