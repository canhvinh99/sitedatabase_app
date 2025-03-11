import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';

export function getAllCell(body) {
    var functionName = "getAllCell";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName });
}

export function getCellData(body) {
    var functionName = "getCellData";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName });
}

export function filterCellName(body) {
    var functionName = "filterCellName";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName });
}

export function getConfigCell(body) {
    var functionName = "getConfigCell";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName });
} 

export function getTrendKPIConfig(body) {
    var functionName =  "get-trend-kpi-config";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName});
  }

  export function getAllCell5g(body) {
    var functionName = "get-all-cell-5g";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName });
}

export function getCellData5g(body) {
    var functionName = "get-cell-data-5g";
    return apiClient.post(API_CONFIG.REDIRECT_FUN, { ...body, functionName });
}