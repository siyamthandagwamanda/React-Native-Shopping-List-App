import {
  ADD_ITEM,
  addItem,
  DELETE_ITEM,
  deleteItem,
  EDIT_ITEM,
  editItem,
  FINISH_SHOPPING,
  finishShopping,
  SET_LEVEL,
  setLevel,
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
    expect(action.payload.status).toBe('toBuy');
    expect(action.payload.level).toBe('full');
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

  test('finishShopping creates a FINISH_SHOPPING action', () => {
    expect(finishShopping()).toEqual({ type: FINISH_SHOPPING });
  });

  test('setLevel creates a SET_LEVEL action', () => {
    expect(setLevel('1', 'low')).toEqual({ type: SET_LEVEL, payload: { id: '1', level: 'low' } });
  });
});