import { TYPES } from '../types.js';

const initState = {
    listNetworkSpeed: [],
    warningDownLoad: null,
    warningUpload: null,
};

const speedtestReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_LIST_NETWORK_SPEED:
            return {
                ...state,
                listNetworkSpeed: payload.lstObject.data,
            };
        case TYPES.GET_WARNING_CONFIG:
            return {
                ...state,
                warningDownLoad: payload.lstObject.data.warningDownload,
                warningUpload: payload.lstObject.data.warningUpload
            };
        default:
            return state;
    }
};

export default speedtestReducer;