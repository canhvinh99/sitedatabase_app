import { TYPES } from '../types.js';

const initState = {
    reportCountry: null,
    reportProvince: null,
    reportDistrict: null,
    reportCommune: null
};

const reportReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_REPORT_BY_COUNTRY:
            // console.log("DA VAO",payload.data)
            return {
                ...state,
                reportCountry: payload.data,
            };
        case TYPES.GET_REPORT_BY_PROVINCE:
            // console.log("DA VAO",payload.data)
            return {
                ...state,
                reportProvince: payload.data,
            };
        case TYPES.GET_REPORT_BY_DISTRICT:
            // console.log("DA VAO",payload.data)
            return {
                ...state,
                reportDistrict: payload.data,
            };
        case TYPES.GET_REPORT_BY_COMMUNE:
            // console.log("DA VAO",payload.data)
            return {
                ...state,
                reportCommune: payload.data,
            };
        default:
            return state;
    }
};

export default reportReducer;