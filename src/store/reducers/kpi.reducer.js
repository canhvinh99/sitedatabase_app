import { TYPES } from '../types.js';

const initState = {
    loading: false,
    loadingMore: false,
    kpiMimoChartData: [],
    rangeX:[],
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
        case TYPES.GET_KPI_MIMO_CHART_SUCCESS:
            return {
                ...state,
                kpiMimoChartData: payload.dataSets,
                rangeX: payload.dateArray,
                loading: false
            };
        default:
            return state;
    }
};

export default kpiReducer;