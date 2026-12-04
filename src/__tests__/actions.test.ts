import shoppingReducer from '../redux/shoppingReducer';
import {
  ADD_ITEM,
  addItem,
  DELETE_ITEM,
  deleteItem,
  EDIT_ITEM,
  editItem,
  TOGGLE_ITEM,
  toggleItem,
} from '../redux/actions';

describe('action creators', () => {
  test('addItem creates an ADD_ITEM action', () => {
    const action = addItem('Milk', 2);
    expect(action.type).toBe(ADD_ITEM);
    expect(action.payload.name).toBe('Milk');
    expect(action.payload.quantity).toBe(2);
    expect(action.payload.purchased).toBe(false);
    expect(action.payload.id).toBeDefined();
  });

  test('editItem creates an EDIT_ITEM action', () => {
    expect(editItem('1', 'Bread', 3)).toEqual({
      type: EDIT_ITEM,
      payload: { id: '1', name: 'Bread', quantity: 3 },
    });
  });

  test('deleteItem creates a DELETE_ITEM action', () => {
    expect(deleteItem('1')).toEqual({ type: DELETE_ITEM, payload: '1' });
  });

  test('toggleItem creates a TOGGLE_ITEM action', () => {
    expect(toggleItem('1')).toEqual({ type: TOGGLE_ITEM, payload: '1' });
  });
});
