import { TYPES } from '../types.js';

const initState = {
    loading: false,
    loadingCbx: false,
    listStationHouse: [],
    cbxStationHouse: []
};

const stationHouseReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.GET_LIST_STATION_HOUSE:
            return {
                ...state,
                loading: true
            };
        case TYPES.GET_LIST_STATION_HOUSE_SUCCESS:
            return {
                ...state,
                listStationHouse: payload,
                loading: false
            };
        case TYPES.GET_CBX_STATION_HOUSE:
            return {
                ...state,
                loadingCbx: true
            };
        case TYPES.GET_CBX_STATION_HOUSE_SUCCESS:
            return {
                ...state,
                cbxStationHouse: payload,
                loadingCbx: false
            };
        default:
            return state;
    }
};

export default stationHouseReducer;