const redux = require("redux");

// Actions
const ADD_TODO = "Add TODO";
const TOGGLE_TODO = "Toggle TODO";

// Action creators
const addTodo = (text) => ({ text, type: ADD_TODO }); // Add todo action
const toggleTodo = (index) => ({ index, type: TOGGLE_TODO }); //Toggle todo action

// Initial state
const initialState = { todos: [] };

// Reducers must return the updated state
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
        todos: state.todos.map((todo, i) => {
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

// Creating the store
const store = redux.createStore(todoReducer);

// dispatch actions
store.dispatch(addTodo("Wakeup at 4 am"));
store.dispatch(addTodo("Sleep at 10 pm"));
store.dispatch(toggleTodo(0));
store.dispatch(addTodo("Gym at 6am."));

// read the date from the store
console.log(store.getState());
