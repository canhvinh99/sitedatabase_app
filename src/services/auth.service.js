import API_CONFIG from '../constants/api-config';
import apiClient from '../utils/request';
import configureStore from '../store';
const { store } = configureStore();

export function userLogin(functionName, userName, password, ) {
  return apiClient.post(API_CONFIG.LOGIN, { functionName,userName, password }, { headers: {
    'Accept-Language':store.getState().languageState.code,
   }});
}
