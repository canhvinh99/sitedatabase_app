
import { getListCellSector } from '../../services/cellsector.service.js';
import { TYPES } from '../types.js';
export const getLstCellSector = (body) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_LIST_CELL_SECTOR });
            const { data } = await getListCellSector(body);
            if (data) {
                dispatch({ type: TYPES.GET_LIST_CELL_SECTOR_SUCCESS, payload: data });
            }else{
                dispatch({ type: TYPES.GET_LIST_CELL_SECTOR_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_LIST_CELL_SECTOR_SUCCESS, payload: [] });
        }
    };
};