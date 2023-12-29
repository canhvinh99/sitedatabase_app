import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';
import configureStore from '../store';
const { store } = configureStore();

export function getListStationHouse(body) {
    var functionName = "getListStationHouse";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName },
        {
            headers: {
                'Accept-Language': store.getState().languageState.code
            }
        });
}
export function getCbxStationHouse(provinceId) {
    var functionName = "getCbxStationHouse";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName, provinceId });
}
export function deleteStationHouse(id) {
    var functionName = "deleteStationHouse";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName, id });
}

export function uploadStationData(fileCreateRequest,
    stationHouseCode,
    longitude,
    latitude,
    height,
    columnType,
    masterColumn,
    problem,
    provinceId,
    groupProblemId,
    createdDatetime) {
    return apiClient.post(API_CONFIG.UP_STATION_DATA, fileCreateRequest, {
        params: {
            stationHouseCode,
            longitude,
            latitude,
            height,
            columnType,
            masterColumn,
            provinceId,
            problem,
            groupProblemId,
            createdDatetime
        }, headers: {
            'Accept-Language': store.getState().languageState.code, "Content-Type": "multipart/form-data"
        }
    });
}

export function editStationData(fileCreateRequest,
    id,
    stationHouseCode,
    longitude,
    latitude,
    height,
    columnType,
    masterColumn,
    problem,
    groupProblemId,
    createdDatetime) {
    return apiClient.post(API_CONFIG.EDIT_STATION_DATA, fileCreateRequest, {
        params: {
            id,
            stationHouseCode,
            longitude,
            latitude,
            height,
            columnType,
            masterColumn,
            problem,
            groupProblemId,
            createdDatetime
        }, headers: {
            'Accept-Language': store.getState().languageState.code, "Content-Type": "multipart/form-data"
        }
    });
}

export function approveAndRejectStationHouse(body) {
    var functionName = "updateBrowserStationHouse";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName });
}


export function updateDetailProgressStationHouse(fileCreateRequest,
    id,
    stationHouseCode,
    longitude,
    latitude,
    height,
    columnType,
    masterColumn,
    problem,
    groupProblemId,
    resolveProgress,
    createdDatetime) {
    return apiClient.post(API_CONFIG.UPDATE_DETAIL_STATION_HOUSE, fileCreateRequest, {
        params: {
            id,
            stationHouseCode,
            longitude,
            latitude,
            height,
            columnType,
            masterColumn,
            problem,
            groupProblemId,
            resolveProgress,
            createdDatetime
        }, headers: {
            'Accept-Language': store.getState().languageState.code, "Content-Type": "multipart/form-data"
        }
    });
}