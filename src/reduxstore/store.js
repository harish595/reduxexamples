import { applyMiddleware, createStore } from "redux";
// import { cakeReducer } from "./cakes/cakeReducer";
import logger from "redux-logger";
// import { userReducer } from "./users/fetchReducer";
import rootReducers from "./rootReducers";
import { thunk } from "redux-thunk";



const store = createStore(rootReducers , applyMiddleware(logger,thunk));

export default store;