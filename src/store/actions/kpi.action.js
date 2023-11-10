import { processColor } from 'react-native';
import { filterCellName, getAllCell, getCellData } from '../../services/kpi.service.js';
import { TYPES } from '../types.js';
import { convertDMYHMS } from '../../utils/helper.js';
export const fetchAllCell = (body) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI });
            const { data } = await getAllCell(body);
            console.log(data);
            if (data && Array.isArray(data)) {
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: [] });
        }
    };
};
const COLOR_SHOW = ["#ff0000", '#05f599', '#ffa200', '#44ff00', '#00fffb', '#002fff', '#fbff00', '#aa00ff', '#f505d9'];

export const fetchCelLData = (body) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI });
            const { data, errorCode } = await getCellData(body);
            var dataSets = [];
            const dateArray = [];
            if (data) {
                if (errorCode == 0) {
                    if(!data.data){return;}
                    dateArray.push(data.fromDateRoot);
                    for (var line in data.data) {
                        if (data.data.hasOwnProperty(line)) {
                            var items = data.data[line];
                            var values = [];
                            for (var i = 0; i < items.length; i++) {
                                // var collectTimeLabel = items[i].collectTimeLabel;
                                values.push({
                                    x: 1, y: items[i].value,
                                    collectTime: items[i].collectTime,
                                    marker: items[i].value + "\n" + items[i].collectTimeLabel
                                });
                                dateArray.push(items[i].collectTime);
                            }
                            values.sort((a, b) => new Date(a.collectTime) - new Date(b.collectTime));
                            values.forEach((item, index) => {
                                item.x = index + 1;
                            });
                            dataSets.push({
                                values: values,
                                label: line,
                                config: {
                                    lineWidth: 2,
                                    drawValues: true,
                                    circleRadius: 5,
                                    highlightEnabled: true,
                                    drawHighlightIndicators: true,
                                    color: processColor(COLOR_SHOW[dataSets.length]),
                                    drawFilled: true,
                                    valueTextSize: 10,
                                    fillColor: processColor('white'),
                                    fillAlpha: 45,
                                    valueFormatter: "###.###",
                                    circleColor: processColor(COLOR_SHOW[dataSets.length]),
                                }
                            });
                        }
                    }
                    dateArray.push(data.toDateRoot);
                    dateArray.sort((a, b) => new Date(a.collectTime) - new Date(b.collectTime));
                    dataSets.forEach((dataSet) => {
                        // Duyệt qua mỗi phần tử trong dataSet
                        dataSet.values.forEach((dataPoint) => {
                            // Tìm vị trí của mốc thời gian tương ứng trong dateArray

                            const index = dateArray.findIndex((date) => date == dataPoint.collectTime);
                            if (index !== -1) {
                                dataPoint.x = index;
                            }
                        });
                    });
                    if (Array.isArray(dataSets)) {
                        dispatch({ type: TYPES.GET_KPI_MIMO_CHART_SUCCESS, payload: { dataSets, dateArray } });
                    }
                } else {
                    console.log('err');
                    dispatch({ type: TYPES.GET_KPI_MIMO_CHART_FAIL, payload: { message: data } });
                }

            }

        } catch (e) {
            dispatch({ type: TYPES.GET_KPI_MIMO_CHART_FAIL, payload: { message: data } });
            throw e;
            // dispatch({ type: TYPES.GET_CELL_DATA_KPI_SUCCESS, payload: [] });
        }
    };
};

export const fetchFilterCellName = (body) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_FILTER_CELL_NAME });
            const { data } = await filterCellName(body);
            if (data && Array.isArray(data)) {
                dispatch({ type: TYPES.GET_FILTER_CELL_NAME_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_FILTER_CELL_NAME_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_FILTER_CELL_NAME_SUCCESS, payload: [] });
            throw e;
        }
    };
};


