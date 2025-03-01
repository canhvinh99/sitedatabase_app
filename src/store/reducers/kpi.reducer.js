import { TYPES } from '../types.js';

const initState = {
    loading: false,
    loadingMore: false,
    loadingCbx: false,
    listFilterCellName: [],
    kpiMimoChartData: [],
    rangeX: [],
    listKpiOss: [],
    listKpiMimo: [],
    listTrendKpiConfig: [],
    errorMessage: null
};

const kpiReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_ALL_CELL_KPI:
            return {
                ...state,
                errorMessage: null,
                loading: true
            };
        case TYPES.GET_ALL_CELL_KPI_SUCCESS:
            return {
                ...state,
                listKpiOss: payload,
                errorMessage: null,
                loading: false
            };
        case TYPES.GET_KPI_MIMO_CHART_SUCCESS:
            return {
                ...state,
                kpiMimoChartData: payload.dataSets,
                rangeX: payload.dateArray,
                errorMessage: null,
                loading: false
            };
        case TYPES.GET_KPI_MIMO_CHART_FAIL:
            return {
                ...state,
                kpiMimoChartData: [],
                rangeX: [],
                errorMessage: payload.message,
                loading: false
            };
        case TYPES.GET_FILTER_CELL_NAME:
            return {
                ...state,
                loadingCbx: true
            };
        case TYPES.GET_FILTER_CELL_NAME_SUCCESS:
            return {
                ...state,
                listFilterCellName: payload,
                loadingCbx: false
            };
        case TYPES.SELECT_ITEM_OSS:
            return {
                ...state,
                listKpiOss: payload
            };
        case TYPES.GET_LIST_TREND_KPI_CONFIG:
            return {
                ...state,
                listTrendKpiConfig: payload
            };
        default:
            return state;
    }
};

export default kpiReducer;