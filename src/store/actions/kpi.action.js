import { getAllCell, getCellData } from '../../services/kpi.service.js';
import { TYPES } from '../types.js';
export const fetchAllCell = (body) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI });
            const { data } = await getAllCell(body);
            console.log(data);
            if (data && Array.isArray(data)) {
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: [] });
        }
    };
};

export const fetchCelLData = (body) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CELL_DATA_KPI });
            const { data } = await getCellData(body);
            console.log(JSON.stringify(data));
            if (data && data.data) {
                var labels = [];
                for (var line in data.data) {
                    if (data.data.hasOwnProperty(line)) {
                        var items = data.data[line];
                        for (var i = 0; i < items.length; i++) {
                            var collectTimeLabel = items[i].collectTimeLabel;
                            labels.push(collectTimeLabel);
                        }
                    }
                }
                console.log("lables nè: " + labels);
            }
            // if (data && Array.isArray(data)) {
            //     dispatch({ type: TYPES.GET_CELL_DATA_KPI_SUCCESS, payload: data });
            // }else{
            //     dispatch({ type: TYPES.GET_CELL_DATA_KPI_SUCCESS, payload: [] });
            // }
        } catch (e) {
            // dispatch({ type: TYPES.GET_CELL_DATA_KPI_SUCCESS, payload: [] });
        }
    };
};