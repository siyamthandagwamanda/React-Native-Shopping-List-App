import { configureStore } from '@reduxjs/toolkit';
import {
  addItem,
  deleteItem,
  editItem,
  finishShopping,
  setLevel,
  toggleItem,
} from '../redux/actions';
import shoppingReducer from '../redux/shoppingReducer';

const createTestStore = () => configureStore({ reducer: shoppingReducer });

describe('store integration', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
  });

  test('adds an item', () => {
    store.dispatch(addItem('Milk', 2));
    const items = store.getState().items;
    expect(items.length).toBe(1);
    expect(items[0].name).toBe('Milk');
    expect(items[0].quantity).toBe(2);
  });

  test('edits an item', () => {
    store.dispatch(addItem('Milk', 1));
    const id = store.getState().items[0].id;
    store.dispatch(editItem(id, 'Oat milk', 3));
    expect(store.getState().items[0].name).toBe('Oat milk');
    expect(store.getState().items[0].quantity).toBe(3);
  });

  test('marks an item as purchased', () => {
    store.dispatch(addItem('Milk', 1));
    const id = store.getState().items[0].id;
    store.dispatch(toggleItem(id));
    expect(store.getState().items[0].purchased).toBe(true);
  });

  test('deletes an item', () => {
    store.dispatch(addItem('Milk', 1));
    const id = store.getState().items[0].id;
    store.dispatch(deleteItem(id));
    expect(store.getState().items.length).toBe(0);
  });

  test('full pantry cycle: buy, use up, back on the list', () => {
    store.dispatch(addItem('Milk', 1));
    const id = store.getState().items[0].id;

    store.dispatch(toggleItem(id)); // ticked in the shop
    store.dispatch(finishShopping()); // home: goes to the pantry
    expect(store.getState().items[0].status).toBe('inPantry');

    store.dispatch(setLevel(id, 'half')); // still some left
    expect(store.getState().items[0].status).toBe('inPantry');

    store.dispatch(setLevel(id, 'low')); // almost done
    expect(store.getState().items[0].status).toBe('toBuy');
    expect(store.getState().items[0].purchased).toBe(false);
  });
});