import { ShoppingAction } from '../redux/actions';
import shoppingReducer from '../redux/shoppingReducer';
import { ShoppingItem } from '../redux/types';

const milk: ShoppingItem = {
  id: '1',
  name: 'Milk',
  quantity: 1,
  purchased: false,
  status: 'toBuy',
  level: 'full',
};
const bread: ShoppingItem = {
  id: '2',
  name: 'Bread',
  quantity: 2,
  purchased: false,
  status: 'toBuy',
  level: 'full',
};

describe('shoppingReducer', () => {
  test('returns the initial state', () => {
    // An action the reducer doesn't know, like the ones Redux sends when it starts
    const unknownAction = { type: 'UNKNOWN' } as unknown as ShoppingAction;
    expect(shoppingReducer(undefined, unknownAction)).toEqual({ items: [] });
  });

  test('handles ADD_ITEM', () => {
    const state = shoppingReducer({ items: [] }, { type: 'ADD_ITEM', payload: milk });
    expect(state.items).toEqual([milk]);
  });

  test('handles EDIT_ITEM', () => {
    const state = shoppingReducer(
      { items: [milk, bread] },
      { type: 'EDIT_ITEM', payload: { id: '1', name: 'Oat milk', quantity: 3 } }
    );
    expect(state.items[0]).toEqual({ ...milk, name: 'Oat milk', quantity: 3 });
    expect(state.items[1]).toEqual(bread);
  });

  test('handles DELETE_ITEM', () => {
    const state = shoppingReducer({ items: [milk, bread] }, { type: 'DELETE_ITEM', payload: '1' });
    expect(state.items).toEqual([bread]);
  });

  test('handles TOGGLE_ITEM', () => {
    const state = shoppingReducer({ items: [milk] }, { type: 'TOGGLE_ITEM', payload: '1' });
    expect(state.items[0].purchased).toBe(true);
  });

  test('does not change the old state', () => {
    const oldState = { items: [milk] };
    shoppingReducer(oldState, { type: 'DELETE_ITEM', payload: '1' });
    expect(oldState.items).toEqual([milk]);
  });

  test('FINISH_SHOPPING moves ticked items to the pantry, full', () => {
    const tickedMilk = { ...milk, purchased: true };
    const state = shoppingReducer({ items: [tickedMilk, bread] }, { type: 'FINISH_SHOPPING' });
    expect(state.items[0]).toEqual({ ...milk, status: 'inPantry', level: 'full', purchased: false });
    expect(state.items[1]).toEqual(bread); // not ticked, so it stays on the list
  });

  test('SET_LEVEL half keeps the item in the pantry', () => {
    const pantryMilk: ShoppingItem = { ...milk, status: 'inPantry' };
    const state = shoppingReducer(
      { items: [pantryMilk] },
      { type: 'SET_LEVEL', payload: { id: '1', level: 'half' } }
    );
    expect(state.items[0].level).toBe('half');
    expect(state.items[0].status).toBe('inPantry');
  });

  test('SET_LEVEL low puts the item back on the shopping list', () => {
    const pantryMilk: ShoppingItem = { ...milk, status: 'inPantry' };
    const state = shoppingReducer(
      { items: [pantryMilk] },
      { type: 'SET_LEVEL', payload: { id: '1', level: 'low' } }
    );
    expect(state.items[0].level).toBe('low');
    expect(state.items[0].status).toBe('toBuy');
  });
});