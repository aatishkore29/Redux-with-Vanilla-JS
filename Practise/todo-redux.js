
import redux from "redux";

// Actions
const ADD_TODO = "Add TODO"
const TOGGLE_TODO = "Toggle TODO";

// Action creators

const addTodo = (text) => ({ text, type: ADD_TODO }); // Add todo action
const toggleTodo = (index) => ({index, type: TOGGLE_TODO}); //Toggle todo action