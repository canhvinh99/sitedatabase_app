import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';

export function getListNetwork() {
  var functionName = "getListNetwork";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName});
} 