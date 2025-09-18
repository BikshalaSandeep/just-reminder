import { legacy_createStore as createStore } from "redux";

function Reducer(currentState = { name: "sandeep" }, action) {
  console.log("Reducer called with:", currentState, action);

  if (action.type === "suman") {
    return { name: "suman" };
  }
  return currentState; // return state instead of overwriting always
}

// Create store
const store = createStore(Reducer);

export default store;
