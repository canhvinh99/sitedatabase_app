import { TYPES } from '../types.js';

const initState = {
    isLoggedIn: false,
    loading: false,
    token: '',
    error: '',
    userName: '',
    userFullName: '',
    userProvinceId: null,
    userProvinceName: '',
    phoneNumber: null,
    email:"",
    mobileUserCode: "",
    admin:0
};

const authReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.LOGIN_LOADING:
            return {
                ...state,
                loading: true,
            };
        case TYPES.LOGIN_SUCCESS:
            return {
                ...state,
                isLoggedIn: true,
                token: payload.token,
                userName: payload.userName,
                userFullName: payload.userFullName,
                userProvinceId: payload.provinceId,
                userProvinceName: payload.provinceName,
                phoneNumber: payload.phoneNumber,
                email: payload.email,
                mobileUserCode: payload.mobileUserCode,
                admin: payload.admin
            };
        case TYPES.LOGIN_FAILED:
            return {
                ...state,
                pending: false,
                error: payload.error,
            };
        case TYPES.LOG_OUT:
            return {
                ...initState,
                isLoggedIn: false,
            };
        case TYPES.LOGIN_FAILED:
            return {
                ...state,
                pending: false,
                error: payload.error,
            };
        case TYPES.LOG_OUT:
            return {
                ...initState,
                isLoggedIn: false,
            };
        case TYPES.EXPIRED_TOKEN:
            return {
                ...initState,
                error: payload.error,
            };
        case TYPES.SAVE_ACCOUNT:
        default:
            return state;
    }
};

export default authReducer;