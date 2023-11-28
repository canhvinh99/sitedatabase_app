import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import API_CONFIG from '../constants/api-config';
import configureStore from '../store';
const { store } = configureStore();

import authActions from '../store/actions/auth.action.js';

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  headers:{
    'Content-Type':'application/json',
    'Accept-Language':'vi',
    'User-Name':'nqm',
    'Password':'0df8a50a26af1d76fa4c411591abeb93',
    'TypeApp':'1'
  }
});

apiClient.interceptors.request.use(
  async (config) => {
    // console.error('Request Params:', config.params);
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    throw error;
  },
);

apiClient.interceptors.response.use(
  async (response) => {
    return response.data;
  },
  async (error) => {
    if (error.response.status === 401) {
      await AsyncStorage.removeItem('token');
      store.dispatch(authActions.expiredToken('Phiên đăng nhập đã hết hạn'));
    } else {
      throw error;
    }
  },
);

export default apiClient;
