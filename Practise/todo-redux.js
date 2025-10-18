import redux from "redux";

// Actions
const ADD_TODO = "Add TODO";
const TOGGLE_TODO = "Toggle TODO";

// Action creators
const addTodo = (text) => ({ text, type: ADD_TODO }); // Add todo action
const toggleTodo = (index) => ({ index, type: TOGGLE_TODO }); //Toggle todo action

// Initial state
const initialState = { todo: [] };

// Reducers
function todoReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TODO:

    case TOGGLE_TODO:

    default:
      return state;
  }
}
