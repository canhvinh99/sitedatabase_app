import { TYPES } from '../types.js';

const initState = {
    listProvince: [],
    listDistrict: [],
    listCommune: [],
    templistProvince: [],
    templistDistrict: [],
    templistCommune: [],
};

const locationReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_LIST_PROVINCE:
            return {
                ...state,
                listProvince: payload.lstObject.data,
                templistProvince: payload.lstObject.data
            };
        case TYPES.GET_LIST_DISTRICT:
            return {
                ...state,
                listDistrict: payload.lstObject.data,
                templistDistrict: payload.lstObject.data,
            };
        case TYPES.GET_LIST_COMMUNE:
            return {
                ...state,
                listCommune: payload.lstObject.data,
                templistCommune: payload.lstObject.data,
            };
        case TYPES.SET_TEMP_PROVINCE:
            return {
                ...state,
                templistProvince: payload.tempProvince,
            };
        case TYPES.SET_TEMP_DISTRICT:
            return {
                ...state,
                templistDistrict: payload.tempDistrict,
            };
        case TYPES.SET_TEMP_COMMUNE:
            return {
                ...state,
                templistCommune: payload.tempCommune,
            };
        case TYPES.SET_TEMP:
            return {
                ...state,
                templistProvince: state.listProvince,
                templistDistrict: state.listDistrict
            };
        default:
            return state;
    }
};

export default locationReducer;