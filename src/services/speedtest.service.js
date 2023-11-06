import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';
import configureStore from '../store';
const { store } = configureStore();

export function uploadImage(fileCreateRequest, provinceId,
  districtId,
  downloadSpeed,
  communeName,
  networkId,
  uploadSpeed,
  location,
  createdBy,
  staffId,
  communeId,
  notes,
  networkTech,
  population) {
  return apiClient.post(API_CONFIG.UP_IMG, fileCreateRequest, { params:{provinceId,
    districtId,
    downloadSpeed,
    communeName,
    networkId,
    uploadSpeed,
    location,
    createdBy,
    staffId,
    communeId,
    notes, 
    networkTech,
    population},headers: {
    'Accept-Language':store.getState().languageState.code, "Content-Type": "multipart/form-data"
   } });
} 

export function getListNetworkSpeed(fromDate, toDate, provinceId, districtId,staffId) {
  var functionName = "getListNetworkSpeed";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName,fromDate, toDate, provinceId, districtId,staffId});
}

export function getImage(path) {
  var functionName = "getImage";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName,path});
}

export function removeSpeedTest(id) {
  var functionName = "deleteSpeedTest";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName,id});
}
export function getWarningConfigAPP() {
  var functionName = "getWarningConfig";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName});
}