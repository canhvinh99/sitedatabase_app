import { TYPES } from '../types.js';
import { getListGnettrack} from '../../services/gnettrack.service.js';
export const getLstGnettrack = (fromDate, toDate, provinceId, districtId, staffId) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const lstObject = await getListGnettrack(fromDate, toDate, provinceId, districtId,staffId);
            dispatch({ type: TYPES.GET_LIST_GNETTRACK, payload: { lstObject } });
        } catch (e) {

        }
    };
};
