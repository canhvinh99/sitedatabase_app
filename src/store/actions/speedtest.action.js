import { TYPES } from '../types.js';
import { getListNetworkSpeed, getWarningConfigAPP } from '../../services/speedtest.service.js';
export const getLstNetworkSpeed = (fromDate, toDate, provinceId, districtId, staffId) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const lstObject = await getListNetworkSpeed(fromDate, toDate, provinceId, districtId,staffId);
            dispatch({ type: TYPES.GET_LIST_NETWORK_SPEED, payload: { lstObject } });
        } catch (e) {

        }
    };
};

export const getWarningConfig = () => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const lstObject = await getWarningConfigAPP();
            dispatch({ type: TYPES.GET_WARNING_CONFIG, payload: { lstObject } });
        } catch (e) {

        }
    };
};