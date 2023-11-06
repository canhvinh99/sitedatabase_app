import { TYPES } from '../types.js';
import { getReportByCountry, getReportByProvince, getReportByDistrict, getReportByCommune } from '../../services/report.service';
export const getReportByCountryClient = (fromDate) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const {data} = await getReportByCountry(fromDate);
            dispatch({ type: TYPES.GET_REPORT_BY_COUNTRY, payload: { data } });
        } catch (e) {

        }
    };
};
export const getReportByProvinceClient = (fromDate,provinceId) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const {data} = await getReportByProvince(fromDate, provinceId);
            dispatch({ type: TYPES.GET_REPORT_BY_PROVINCE, payload: { data } });
        } catch (e) {

        }
    };
};
export const getReportByDistrictClient = (fromDate,districtId) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const {data} = await getReportByDistrict(fromDate,districtId);
            dispatch({ type: TYPES.GET_REPORT_BY_DISTRICT, payload: { data } });
        } catch (e) {

        }
    };
};
export const getReportByCommuneClient = (fromDate,districtId,communeId) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const {data} = await getReportByCommune(fromDate,districtId,communeId);
            dispatch({ type: TYPES.GET_REPORT_BY_COMMUNE, payload: { data } });
        } catch (e) {

        }
    };
};