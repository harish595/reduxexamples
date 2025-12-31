import { combineReducers } from "redux";
import { cakeReducer } from "./cakes/cakeReducer";
import { userReducer } from "./users/fetchReducer";


const rootReducers = combineReducers({
    cake : cakeReducer,
    user : userReducer
});
export default rootReducers;


