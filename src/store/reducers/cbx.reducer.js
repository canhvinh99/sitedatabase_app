import { TYPES } from '../types.js';

const initState = {
    loadingCT: false,
    cbxColumnType: [],

    loadingFB: false,
    cbxFrequencyBand: [],

    loadingMC: false,
    cbxMasterColumn: [],

    loadingAT: false,
    cbxAntenType: [],

    loadingOSV: false,
    cbxOptionSetValue: [],

    loadingCell: false,
    cbxCell: [],

    loadingProblem: false,
    cbxProblem: [],

    loadingGroupProblem: false,
    cbxGroupProblem: [],
};

const cbxReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_CBX_COLUMN_TYPE:
            return {
                ...state,
                loadingCT: true
            };
        case TYPES.GET_CBX_COLUMN_TYPE_SUCCESS:
            return {
                ...state,
                cbxColumnType: payload,
                loadingCT: false
            };
        case TYPES.GET_CBX_FREQUENCY_BAND:
            return {
                ...state,
                loadingFB: true
            };
        case TYPES.GET_CBX_FREQUENCY_BAND_SUCCESS:
            return {
                ...state,
                cbxFrequencyBand: payload,
                loadingFB: false
            };
        case TYPES.GET_CBX_MASTER_COLUMN:
            return {
                ...state,
                loadingMC: true
            };
        case TYPES.GET_CBX_MASTER_COLUMN_SUCCESS:
            return {
                ...state,
                cbxMasterColumn: payload,
                loadingMC: false
            };
        case TYPES.GET_CBX_ANTEN_TYPE:
            return {
                ...state,
                loadingAT: true
            };
        case TYPES.GET_CBX_ANTEN_TYPE_SUCCESS:
            return {
                ...state,
                cbxAntenType: payload,
                loadingAT: false
            };
        case TYPES.GET_CBX_OSV:
            return {
                ...state,
                loadingOSV: true
            };
        case TYPES.GET_CBX_OSV_SUCCESS:
            return {
                ...state,
                cbxOptionSetValue: payload,
                loadingOSV: false
            };
        case TYPES.GET_CBX_CELL:
            return {
                ...state,
                loadingCell: true
            };
        case TYPES.GET_CBX_CELL_SUCCESS:
            return {
                ...state,
                cbxCell: payload,
                loadingCell: false
            };
        case TYPES.GET_CBX_PROBLEM:
            return {
                ...state,
                loadingProblem: true
            };
        case TYPES.GET_CBX_PROBLEM_SUCCESS:
            return {
                ...state,
                cbxProblem: payload,
                loadingProblem: false
            };
        case TYPES.GET_GROUP_PROBLEM:
            return {
                ...state,
                loadingGroupProblem: true
            };
        case TYPES.GET_GROUP_PROBLEM_SUCCESS:
            return {
                ...state,
                cbxGroupProblem: payload,
                loadingGroupProblem: false
            };
        default:
            return state;
    }
};

export default cbxReducer;