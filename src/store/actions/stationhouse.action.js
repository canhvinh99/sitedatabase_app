
import { getCbxStationHouse, getListStationHouse } from '../../services/stationhouse.service.js';
import { TYPES } from '../types.js';
export const getLstStationHouse = (body) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_LIST_STATION_HOUSE });
            const { data } = await getListStationHouse(body);
            if (data) {
                dispatch({ type: TYPES.GET_LIST_STATION_HOUSE_SUCCESS, payload: data });
            }else{
                dispatch({ type: TYPES.GET_LIST_STATION_HOUSE_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_LIST_STATION_HOUSE_SUCCESS, payload: [] });
        }
    };
};

export const getCbxLstStationHouse = (provinceId) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CBX_STATION_HOUSE });
            const { data } = await getCbxStationHouse(provinceId);
            if (data) {
                dispatch({ type: TYPES.GET_CBX_STATION_HOUSE_SUCCESS, payload: data });
            }else{
                dispatch({ type: TYPES.GET_CBX_STATION_HOUSE_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_STATION_HOUSE_SUCCESS, payload: [] });
        }
    };
};