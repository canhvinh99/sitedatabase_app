import { TYPES } from '../types.js';
import { getListCommune, getListDistrict, getListProvince } from '../../services/location.service';

export const getLstProvince = () => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const lstObject = await getListProvince();
            dispatch({ type: TYPES.GET_LIST_PROVINCE, payload: { lstObject } });
        } catch (e) {

        }
    };
};
export const getLstDistrict = (provinceId) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const lstObject = await getListDistrict(provinceId);
            dispatch({ type: TYPES.GET_LIST_DISTRICT, payload: { lstObject } });
        } catch (e) {
        }
    };
};
export const getLstCommune = (provinceId, districtId) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const lstObject = await getListCommune(provinceId, districtId);
            dispatch({ type: TYPES.GET_LIST_COMMUNE, payload: { lstObject } });
        } catch (e) {
        }
    };
};

export const setTempProvince = (tempProvince) => {
    return {
        type: TYPES.SET_TEMP_PROVINCE,
        payload: { tempProvince },
    };
};
export const setTempDistrict = (tempDistrict) => {
    return {
        type: TYPES.SET_TEMP_DISTRICT,
        payload: { tempDistrict },
    };
};
export const setTempCommune = (tempCommune) => {
    return {
        type: TYPES.SET_TEMP_COMMUNE,
        payload: { tempCommune },
    };
};


export const setTemp = () => {
    return {
        type: TYPES.SET_TEMP
    };
};
