import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';
import configureStore from '../store';
const { store } = configureStore();

export function getListGnettrack(fromDate, toDate, provinceId, districtId, staffId) {
  var functionName = "getListGnettrack";
  return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName, fromDate, toDate, provinceId, districtId, staffId });
}

export function uploadFile(fileCreateRequest, provinceId,
  districtId,
  staffId,
  userName) {
  return apiClient.post(API_CONFIG.UP_FILE, fileCreateRequest, {
    params: {
      provinceId,
      districtId,
      staffId,
      userName
    }, headers: {
      'Accept-Language': store.getState().languageState.code, "Content-Type": "multipart/form-data"
    }
  });
}

export function uploadFileToUpdate(fileCreateRequest, provinceId,
  districtId,
  userName,
  id) {
  return apiClient.post(API_CONFIG.UP_FILE_TO_UPDATE, fileCreateRequest, {
    params: {
      provinceId,
      districtId,
      userName, 
      id
    }, headers: {
      'Accept-Language': store.getState().languageState.code, "Content-Type": "multipart/form-data"
    }
  });
} 