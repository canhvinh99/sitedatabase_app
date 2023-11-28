import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';
import configureStore from '../store';
const { store } = configureStore();

export function getCbxColumnType() {
    var functionName = "getCbxColumnType";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName });
}
export function getCbxFrequencyBand() {
    var functionName = "getCbxFrequencyBand";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName });
}
export function getCbxMasterColumn() {
    var functionName = "getCbxMasterColumn";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName });
}
export function getCbxAntenType() {
    var functionName = "getCbxAntenType";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName });
}
export function getCbxOptinSetValue(optionSetCode) {
    var functionName = "getCbxOptinSetValue";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName, optionSetCode },
        {
            headers: {
                'Accept-Language': store.getState().languageState.code
            }
        });
}
export function getCbxCell(stationHouseCode, networkTech) {
    var functionName = "getCbxCell";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName, stationHouseCode, networkTech });
}
export function getCbxProblem(problemType) {
    var functionName = "getCbxProblem";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName, problemType },
        {
            headers: {
                'Accept-Language': store.getState().languageState.code
            }
        });
}

export function getRootCbx(typeCbx, groupProblemId) {
    var functionName = "getListCbxByType";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName, typeCbx, groupProblemId },
        {
            headers: {
                'Accept-Language': store.getState().languageState.code
            }
        });
}

export function searchGroupProblem(body) {
    var functionName = "search-group-problem";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName },
        {
            headers: {
                'Accept-Language': store.getState().languageState.code
            }
        });
}