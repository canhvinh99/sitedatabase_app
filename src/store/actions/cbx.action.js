
import { getCbxAntenType, getCbxCell, getCbxColumnType, getCbxFrequencyBand, getCbxMasterColumn, getCbxOptinSetValue, getCbxProblem, getRootCbx, searchGroupProblem } from '../../services/cbx.service.js';
import { TYPES } from '../types.js';
export const fetchCbxColumnType = () => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CBX_COLUMN_TYPE });
            const { data } = await getCbxColumnType();
            if (data) {
                dispatch({ type: TYPES.GET_CBX_COLUMN_TYPE_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_CBX_COLUMN_TYPE_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_COLUMN_TYPE_SUCCESS, payload: [] });
        }
    };
};

export const fetchCbxFrequencyBand = () => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CBX_FREQUENCY_BAND });
            const { data } = await getCbxFrequencyBand();
            if (data) {
                dispatch({ type: TYPES.GET_CBX_FREQUENCY_BAND_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_CBX_FREQUENCY_BAND_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_FREQUENCY_BAND_SUCCESS, payload: [] });
        }
    };
};

export const fetchCbxMasterColumn = () => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CBX_MASTER_COLUMN });
            const { data } = await getCbxMasterColumn();
            if (data) {
                dispatch({ type: TYPES.GET_CBX_MASTER_COLUMN_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_CBX_MASTER_COLUMN_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_MASTER_COLUMN_SUCCESS, payload: [] });
        }
    };
};

export const fetchCbxAntenType = () => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CBX_ANTEN_TYPE });
            const { data } = await getCbxAntenType();
            if (data) {
                dispatch({ type: TYPES.GET_CBX_ANTEN_TYPE_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_CBX_ANTEN_TYPE_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_ANTEN_TYPE_SUCCESS, payload: [] });
        }
    };
};

export const fetchCbxOptionSetValue = (code) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CBX_OSV });
            const { data } = await getCbxOptinSetValue(code);
            if (data) {
                dispatch({ type: TYPES.GET_CBX_OSV_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_CBX_OSV_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_OSV_SUCCESS, payload: [] });
        }
    };
};

export const fetchCbxCell = (stationHouseCode, networkTech) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CBX_CELL });
            const { data } = await getCbxCell(stationHouseCode, networkTech);
            if (data) {
                dispatch({ type: TYPES.GET_CBX_CELL_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_CBX_CELL_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_CELL_SUCCESS, payload: [] });
        }
    };
};

export const fetchCbxProblem = (problemType) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_CBX_PROBLEM });
            const { data } = await getCbxProblem(problemType);
            if (data) {
                dispatch({ type: TYPES.GET_CBX_PROBLEM_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_CBX_PROBLEM_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_PROBLEM_SUCCESS, payload: [] });
        }
    };
};

export const fetchRootCbx = (typeCbx,groupProblemId) => {
    return async (dispatch) => {
        try {
            switch (typeCbx) {
                case 'COLUMN_TYPE':
                    dispatch({ type: TYPES.GET_CBX_COLUMN_TYPE });
                    const dataCT = await getRootCbx(typeCbx);
                    if (dataCT.data) {
                        dispatch({ type: TYPES.GET_CBX_COLUMN_TYPE_SUCCESS, payload: dataCT.data });
                    } else {
                        dispatch({ type: TYPES.GET_CBX_COLUMN_TYPE_SUCCESS, payload: [] });
                    }
                    break;
                case 'MASTER_COLUMN':
                    dispatch({ type: TYPES.GET_CBX_MASTER_COLUMN });
                    const dataMC = await getRootCbx(typeCbx);
                    if (dataMC.data) {
                        dispatch({ type: TYPES.GET_CBX_MASTER_COLUMN_SUCCESS, payload: dataMC.data });
                    } else {
                        dispatch({ type: TYPES.GET_CBX_MASTER_COLUMN_SUCCESS, payload: [] });
                    }
                    break;
                case 'FREQUENCY_BAND':
                    dispatch({ type: TYPES.GET_CBX_FREQUENCY_BAND });
                    const dataFB = await getRootCbx(typeCbx);
                    if (dataFB.data) {
                        dispatch({ type: TYPES.GET_CBX_FREQUENCY_BAND_SUCCESS, payload: dataFB.data });
                    } else {
                        dispatch({ type: TYPES.GET_CBX_FREQUENCY_BAND_SUCCESS, payload: [] });
                    }
                    break;
                case 'ANTEN_TYPE':
                    dispatch({ type: TYPES.GET_CBX_ANTEN_TYPE });
                    const dataAT = await getRootCbx(typeCbx);
                    if (dataAT.data) {
                        dispatch({ type: TYPES.GET_CBX_ANTEN_TYPE_SUCCESS, payload: dataAT.data });
                    } else {
                        dispatch({ type: TYPES.GET_CBX_ANTEN_TYPE_SUCCESS, payload: [] });
                    }
                    break;
                case 'STATION_HOUSE_PROBLEM':
                    dispatch({ type: TYPES.GET_CBX_PROBLEM });
                    const dataSHP = await getRootCbx(typeCbx,groupProblemId);
                    if (dataSHP.data) {
                        dispatch({ type: TYPES.GET_CBX_PROBLEM_SUCCESS, payload: dataSHP.data });
                    } else {
                        dispatch({ type: TYPES.GET_CBX_PROBLEM_SUCCESS, payload: [] });
                    }
                    break;
                case 'CELL_SECTOR_PROBLEM':
                    dispatch({ type: TYPES.GET_CBX_PROBLEM });
                    const dataCSP = await getRootCbx(typeCbx);
                    if (dataCSP.data) {
                        dispatch({ type: TYPES.GET_CBX_PROBLEM_SUCCESS, payload: dataCSP.data });
                    } else {
                        dispatch({ type: TYPES.GET_CBX_PROBLEM_SUCCESS, payload: [] });
                    }
                    break;
                default:
                // code block
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_CBX_COLUMN_TYPE_SUCCESS, payload: [] });
            dispatch({ type: TYPES.GET_CBX_MASTER_COLUMN_SUCCESS, payload: [] });
            dispatch({ type: TYPES.GET_CBX_FREQUENCY_BAND_SUCCESS, payload: [] });
            dispatch({ type: TYPES.GET_CBX_ANTEN_TYPE_SUCCESS, payload: [] });
            dispatch({ type: TYPES.GET_CBX_PROBLEM_SUCCESS, payload: [] });
        }
    };
};


export const fetchGroupProblem = (body) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_GROUP_PROBLEM });
            const { data } = await searchGroupProblem(body);
            if (data) {
                dispatch({ type: TYPES.GET_GROUP_PROBLEM_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_GROUP_PROBLEM_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_GROUP_PROBLEM_SUCCESS, payload: [] });
        }
    };
};