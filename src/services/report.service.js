import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';

export function getReportByCountry(fromDate) {
  var functionName = "getReportByCountry";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName,fromDate});
} 

export function getReportByProvince(fromDate,provinceId) {
  var functionName = "getReportByProvince";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName,fromDate,provinceId});
} 

export function getReportByDistrict(fromDate,districtId) {
  var functionName = "getReportByDistrict";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName,fromDate,districtId});
} 

export function getReportByCommune(fromDate,districtId,communeId) {
  var functionName = "getReportByCommune";
  return apiClient.post(API_CONFIG.REDIRECT_FUN,{functionName,fromDate,districtId,communeId});
} 