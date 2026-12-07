import {
  ADD_ITEM,
  DELETE_ITEM,
  EDIT_ITEM,
  FINISH_SHOPPING,
  SET_LEVEL,
  ShoppingAction,
  TOGGLE_ITEM,
} from './actions';
import { ShoppingState } from './types';

const initialState: ShoppingState = {
  items: [],
};

export default function shoppingReducer(
  state: ShoppingState = initialState,
  action: ShoppingAction
): ShoppingState {
  switch (action.type) {
    case ADD_ITEM:
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case EDIT_ITEM:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, name: action.payload.name, quantity: action.payload.quantity }
            : item
        ),
      };

    case DELETE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case TOGGLE_ITEM:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload ? { ...item, purchased: !item.purchased } : item
        ),
      };

    // Everything ticked in the shop goes home to the pantry, full
    case FINISH_SHOPPING:
      return {
        ...state,
        items: state.items.map((item) =>
          item.purchased && item.status !== 'inPantry'
            ? { ...item, purchased: false, status: 'inPantry', level: 'full' }
            : item
        ),
      };

    // Update how much is left. Low or empty puts it back on the shopping list.
    case SET_LEVEL: {
      const { id, level } = action.payload;
      const runningOut = level === 'low' || level === 'empty';
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id
            ? { ...item, level: level, status: runningOut ? 'toBuy' : item.status }
            : item
        ),
      };
    }

    default:
      return state;
  }
}