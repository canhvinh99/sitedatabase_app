import { TYPES } from '../types.js';

const initState = {
    listGnettrack: [],
    templistGnettrack: []
};

const gnettrackReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_LIST_GNETTRACK:
            return {
                ...state,
                listGnettrack: payload.lstObject.data,
                templistGnettrack:payload.lstObject.data
            };
        default:
            return state;
    }
};

export default gnettrackReducer;