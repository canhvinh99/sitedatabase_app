import { TYPES } from '../types.js';

const initState = {
    loading: false,
    loadingMore: false,
    listKpiOss: [],
    listKpiMimo: []
};

const kpiReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_ALL_CELL_KPI:
            return {
                ...state,
                loading: true
            };
        case TYPES.GET_ALL_CELL_KPI_SUCCESS:
            return {
                ...state,
                listKpiOss: payload,
                loading: false
            };
        default:
            return state;
    }
};

export default kpiReducer;