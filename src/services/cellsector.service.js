import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';
import configureStore from '../store';
const { store } = configureStore();

export function getListCellSector(body) {
    var functionName = "getListCellSector";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName },
        {
            headers: {
                'Accept-Language': store.getState().languageState.code
            }
        });
}
export function deleteCellSector(id) {
    var functionName = "deleteCellSector";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName, id });
}

export function uploadCellSectorData(fileCreateRequest,
    cellCode,
    technology,
    sector,
    antenHightColumn,
    antenHightLand,
    frequencyBand,
    azimuth,
    mechanicalTilt,
    electricTilt,
    antenType,
    stationHouseCode,
    provinceId,
    problem,
    longitude,
    latitude,
    groupProblemId) {
    console.log(cellCode,
        technology,
        sector,
        antenHightColumn,
        antenHightLand,
        frequencyBand,
        azimuth,
        mechanicalTilt,
        electricTilt,
        antenType,
        stationHouseCode,
        provinceId,
        problem);
    return apiClient.post(API_CONFIG.UP_CELL_SECTOR_DATA, fileCreateRequest, {
        params: {
            cellCode,
            technology,
            sector,
            antenHightColumn,
            antenHightLand,
            frequencyBand,
            azimuth,
            mechanicalTilt,
            electricTilt,
            antenType,
            stationHouseCode,
            provinceId,
            problem,
            longitude,
            latitude,
            groupProblemId
        }, headers: {
            'Accept-Language': store.getState().languageState.code, "Content-Type": "multipart/form-data"
        }
    });
}

export function editCellSectorData(fileCreateRequest,
    id,
    cellCode,
    technology,
    sector,
    antenHightColumn,
    antenHightLand,
    frequencyBand,
    azimuth,
    mechanicalTilt,
    electricTilt,
    antenType,
    stationHouseCode,
    provinceId,
    problem,
    longitude,
    latitude,
    groupProblemId) {
    return apiClient.post(API_CONFIG.EDIT_CELL_SECTOR_DATA, fileCreateRequest, {
        params: {
            id,
            cellCode,
            technology,
            sector,
            antenHightColumn,
            antenHightLand,
            frequencyBand,
            azimuth,
            mechanicalTilt,
            electricTilt,
            antenType,
            stationHouseCode,
            provinceId,
            problem,
            longitude,
            latitude,
            groupProblemId
        }, headers: {
            'Accept-Language': store.getState().languageState.code, "Content-Type": "multipart/form-data"
        }
    });
}

export function approveAndRejectCellSector(body) {
    var functionName = "updateBrowserCellSector";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName });
}


export function updateDetailProgressCellSector(fileCreateRequest,
    id,
    cellCode,
    technology,
    sector,
    antenHightColumn,
    antenHightLand,
    frequencyBand,
    azimuth,
    mechanicalTilt,
    electricTilt,
    antenType,
    stationHouseCode,
    provinceId,
    problem,
    longitude,
    latitude,
    groupProblemId,
    resolveProgress) {
    return apiClient.post(API_CONFIG.UPDATE_DETAIL_CELL_SECTOR, fileCreateRequest, {
        params: {
            id,
            cellCode,
            technology,
            sector,
            antenHightColumn,
            antenHightLand,
            frequencyBand,
            azimuth,
            mechanicalTilt,
            electricTilt,
            antenType,
            stationHouseCode,
            provinceId,
            problem,
            longitude,
            latitude,
            groupProblemId,
            resolveProgress
        }, headers: {
            'Accept-Language': store.getState().languageState.code, "Content-Type": "multipart/form-data"
        }
    });
}