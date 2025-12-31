import { BUY_CAKE } from "./cakeActionType";

let initialValue = {
    numOfCakes : 25
}


export const cakeReducer = (state =  initialValue, action) =>{
    switch (action.type) {
        case BUY_CAKE:
            return{
                ...state,
                numOfCakes : state.numOfCakes - 1
            }
            break;
    
        default: return state
            break;
    }
}