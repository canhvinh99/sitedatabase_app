import { TYPES } from '../types.js';
import { getListNetwork } from '../../services/network.service.js';
export const getLstNetwork = () => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const lstObject = await getListNetwork();
            dispatch({ type: TYPES.GET_LIST_NETWORK, payload: { lstObject } });
        } catch (e) {

        }
    };
};
export const setTempNetwork = (tempNetwork) => {
    return {
        type: TYPES.SET_TEMP_NETWORK,
        payload: { tempNetwork },
    };
};
export const setTempN = () => {
    return {
        type: TYPES.SET_TEMP_N
    };
};
