import { FETCH_USERS_FAILURE, FETCH_USERS_REQUEST, FETCH_USERS_SUCCESS } from "./fetchType";

const initialValue = {
    loading : false,
    users :[],
    error:""
};

export const userReducer = (state = initialValue , action) =>{
    switch (action.type) {
        case FETCH_USERS_REQUEST:
            return{
                loading : true,
                users:[],
                error:""
            }
            break;
        case FETCH_USERS_SUCCESS:
            return{
                loading : false,
                users:action.payload,
                error:""
            } 
            break;
        case FETCH_USERS_FAILURE:
            return {
                loading:false,
                users:[],
                error : action.payload
            }
    
        default: return state
            break;
    }
}