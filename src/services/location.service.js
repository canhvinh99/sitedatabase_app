import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';

export function getListProvince() {
  var functionName = "getListProvince";
  return apiClient.post(API_CONFIG.REDIRECT_FUN, { functionName });
}
export function getListDistrict(provinceId) {
  var functionName = "getListDistrict";
  return apiClient.post(API_CONFIG.REDIRECT_FUN, {functionName, provinceId});
}
export function getListCommune(provinceId, districtId) {
  var functionName =  "getListCommune";
  return apiClient.post(API_CONFIG.REDIRECT_FUN, {functionName,provinceId, districtId});
}