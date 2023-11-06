import { TYPES } from '../types.js';

const initState = {
    listNetwork: [],
    templistNetwork: []
};

const networkReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_LIST_NETWORK:
            return {
                ...state,
                listNetwork: payload.lstObject.data,
                templistNetwork:payload.lstObject.data
            };
        case TYPES.SET_TEMP_NETWORK:
            return {
                ...state,
                templistNetwork: payload.tempNetwork,
            };
            case TYPES.SET_TEMP_N:
                return {
                    ...state,
                    templistNetwork: state.listNetwork,
                };
        default:
            return state;
    }
};

export default networkReducer;