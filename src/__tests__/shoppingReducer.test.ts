import { ShoppingAction } from '../redux/actions';
import shoppingReducer from '../redux/shoppingReducer';
import { ShoppingItem } from '../redux/types';

const milk: ShoppingItem = { id: '1', name: 'Milk', quantity: 1, purchased: false };
const bread: ShoppingItem = { id: '2', name: 'Bread', quantity: 2, purchased: false };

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
    expect(state.items[0]).toEqual({ id: '1', name: 'Oat milk', quantity: 3, purchased: false });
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
});