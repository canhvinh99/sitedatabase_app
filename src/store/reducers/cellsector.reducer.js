import { TYPES } from '../types.js';

const initState = {
    loading: false,
    listCellSector: [],
};

const cellSectorReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_LIST_CELL_SECTOR:
            return {
                ...state,
                loading: true
            };
        case TYPES.GET_LIST_CELL_SECTOR_SUCCESS:
            return {
                ...state,
                listCellSector: payload,
                loading: false
            };
        default:
            return state;
    }
};

export default cellSectorReducer;