import redux from "redux";

// Actions
const ADD_TODO = "Add TODO";
const TOGGLE_TODO = "Toggle TODO";

// Action creators
const addTodo = (text) => ({ text, type: ADD_TODO }); // Add todo action
const toggleTodo = (index) => ({ index, type: TOGGLE_TODO }); //Toggle todo action

// Initial state
const initialState = { todos: [] };

// Reducers
// must return the updated state
function todoReducer(state = initialState, action) {
  // Takes 2 params
  switch (
    action.type // Uses conditional
  ) {
    case ADD_TODO:
      return {
        ...state,
        todos: [...state.todos, { text: action.text, completed: false }],
      };

    case TOGGLE_TODO:
      return {
        ...state,
        todos: todos.map((todo, i) => {
          if (i == action.index) {
            todo.completed = !todo.completed;
          }
          return todo;
        }),
      };

    default:
      return state;
  }
}
