import { processColor, Platform } from 'react-native';
import { filterCellName, getAllCell, getCellData, getTrendKPIConfig } from '../../services/kpi.service.js';
import { TYPES } from '../types.js';
import { convertDMYHMS, generateRandomColor, isValid } from '../../utils/helper.js';
import configureStore from '../index.js';
const { store } = configureStore();

export const fetchAllCell = (body, getNew) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI });
            const { data } = await getAllCell(body);
            // console.log(data);
            if (getNew) {
                for (var x = 0; x < data.length; x++) {
                    for (var y = 0; y < store.getState().kpiState.listKpiOss.length; y++) {
                        if (data[x].cellName == store.getState().kpiState.listKpiOss[y].cellName
                            && data[x].nodeId == store.getState().kpiState.listKpiOss[y].nodeId
                            && data[x].euTranCell == store.getState().kpiState.listKpiOss[y].euTranCell) {
                            data[x].selected = store.getState().kpiState.listKpiOss[y].selected;
                        }
                    }
                }
            }

            if (data && Array.isArray(data)) {
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: [] });
            throw e;
        }
    };
};
const COLOR_SHOW = ["#ff0000", '#05f599', '#ffa200', '#44ff00', '#00fffb', '#002fff', '#fbff00', '#aa00ff', '#f505d9', "#ff0000", '#05f599', '#ffa200', '#44ff00', '#00fffb', '#002fff', '#fbff00', '#aa00ff', '#f505d9', "#ff0000", '#05f599', '#ffa200', '#44ff00', '#00fffb', '#002fff', '#fbff00', '#aa00ff', '#f505d9'];

export const fetchCellData = (body, trendKpiConfig) => {
    console.log(trendKpiConfig);

    var lstDataChart = store.getState().kpiState.kpiMimoChartData;
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI });
            const { data, errorCode } = await getCellData(body);
            // console.log(data);
            var dataSets = [];
            const dateArray = [];
            if (errorCode == 0) {
                dateArray.push(data.fromDateRoot);
                for (var line in data.data) {
                    if (data.data.hasOwnProperty(line)) {
                        var items = data.data[line];
                        var values = [];
                        for (var i = 0; i < items.length; i++) {
                            // var collectTimeLabel = items[i].collectTimeLabel;
                            // if (type == 1) {
                            //     values.push({
                            //         x: 1, y: items[i].value,
                            //         collectTime: items[i].collectTime,
                            //         marker: items[i].cellName + "\n" + items[i].value + "%" + "\n" + items[i].labelTime
                            //     });
                            // } else {
                            //     if (items[i].tu) {
                            //         values.push({
                            //             x: 1, y: items[i].tu,
                            //             collectTime: items[i].collectTime,
                            //             marker: items[i].cellName + "\n" + items[i].tu + "%" + "\n" + items[i].labelTime
                            //         });
                            //     }
                            // }

                            switch (String(trendKpiConfig?.name || "").trim().toLowerCase()) {
                                case 'mimo':
                                    if (isValid(items[i].value)) {
                                        values.push({
                                            x: 1, y: items[i].value,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].value + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'tu prb dl':
                                    if (isValid(items[i].tu)) {
                                        values.push({
                                            x: 1, y: items[i].tu,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].tu + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'thrput dl':
                                    if (isValid(items[i].thrputDl)) {
                                        values.push({
                                            x: 1, y: items[i].thrputDl,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].thrputDl + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'rtwp':
                                    if (isValid(items[i].rtwp)) {
                                        values.push({
                                            x: 1, y: items[i].rtwp,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].rtwp + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'eps cssr':
                                    if (isValid(items[i].epsCssr)) {
                                        values.push({
                                            x: 1, y: items[i].epsCssr,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].epsCssr + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'eps cdr':
                                    if (isValid(items[i].epsCdr)) {
                                        values.push({
                                            x: 1, y: items[i].epsCdr,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].epsCdr + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'csfb cssr':
                                    if (isValid(items[i].csfbCssr)) {
                                        values.push({
                                            x: 1, y: items[i].csfbCssr,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].csfbCssr + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'rrc congestion':
                                    if (isValid(items[i].rrcCongestion)) {
                                        values.push({
                                            x: 1, y: items[i].rrcCongestion,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].rrcCongestion + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'erab congestion':
                                    if (isValid(items[i].erabCongestion)) {
                                        values.push({
                                            x: 1, y: items[i].erabCongestion,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].erabCongestion + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'ps traffic':
                                    if (isValid(items[i].psTraffic)) {
                                        values.push({
                                            x: 1, y: items[i].psTraffic,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].psTraffic + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'max user':
                                    if (isValid(items[i].maxUser)) {
                                        values.push({
                                            x: 1, y: items[i].maxUser,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].maxUser + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'cqi average':
                                    if (isValid(items[i].cqiAverage)) {
                                        values.push({
                                            x: 1, y: items[i].cqiAverage,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].cqiAverage + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'cqi < 10':
                                    if (isValid(items[i].cqiLessThan10)) {
                                        values.push({
                                            x: 1, y: items[i].cqiLessThan10,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].cqiLessThan10 + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'cqi < 7':
                                    if (isValid(items[i].cqiLessThan7)) {
                                        values.push({
                                            x: 1, y: items[i].cqiLessThan7,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].cqiLessThan7 + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'dl traffic ca':
                                    if (isValid(items[i].dlTrafficCa)) {
                                        values.push({
                                            x: 1, y: items[i].dlTrafficCa,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].dlTrafficCa + (" " + trendKpiConfig?.unit || "") + "\n" + items[i].labelTime
                                        });
                                    }
                                break;
                            }


                            if (!(dateArray.some((item) => item == items[i].collectTime))) {
                                dateArray.push(items[i].collectTime);
                            }

                        }
                        if (!values) {
                            dispatch({ type: TYPES.GET_KPI_MIMO_5G_CHART_FAIL, payload: { message: store.getState().languageState.languageData.NO_RESULT } });
                            return;
                        }
                        values.sort((a, b) => new Date(a.collectTime) - new Date(b.collectTime));
                        values.forEach((item, index) => {
                            item.x = index + 1;
                        });
                        var color;
                        try {
                            if (lstDataChart.filter(item => item.label == line)) {
                                color = lstDataChart.filter(item => item.label == line)[0].config.colorHex;
                            } else {
                                color = generateRandomColor();
                            }
                        } catch (e) {
                            color = generateRandomColor();
                            // throw e;
                        }


                        dataSets.push({
                            values: values,
                            label: line,
                            config: {
                                colorHex: color,
                                lineWidth: 2,
                                drawValues: true,
                                circleRadius: 5,
                                highlightEnabled: true,
                                drawHighlightIndicators: true,
                                color: processColor(color),
                                drawFilled: true,
                                valueTextSize: 10,
                                fillColor: processColor('white'),
                                fillAlpha: 0,
                                valueFormatter: Platform.OS == 'android' ? "###.##" : null,
                                circleColor: processColor(color),
                            }
                        });
                    }
                }
                const { maxY, minY } = dataSets.reduce(
                    (acc, dataSet) => {
                        dataSet.values.forEach(item => {
                            acc.maxY = Math.max(acc.maxY, item.y);
                            acc.minY = Math.min(acc.minY, item.y);
                        });
                        return acc;
                    },
                    { maxY: -Infinity, minY: Infinity }
                );
                dateArray.push(data.toDateRoot);
                dateArray.sort((a, b) => new Date(a) - new Date(b));

                const lstDate = dateArray.map(item => convertDMYHMS(item));
                dataSets.forEach((dataSet) => {
                    dataSet.maxY = maxY;
                    dataSet.minY = minY;
                    // Duyệt qua mỗi phần tử trong dataSet
                    dataSet.values.forEach((dataPoint) => {
                        // Tìm vị trí của mốc thời gian tương ứng trong dateArray

                        const index = dateArray.findIndex((date) => date == dataPoint.collectTime);
                        if (index !== -1) {
                            dataPoint.x = index;
                        }
                    });
                });
                body.type && dataSets.push({
                    values: [{ y: 20 }, { y: 20 }],
                    label: store.getState().languageState.languageData.TARGET,
                    config: {
                        colorHex: 'green',
                        drawValues: false,
                        drawCircles: false,
                        lineWidth: 0,
                        drawHorizontalHighlightIndicator: false,
                        color: processColor('green'),
                    },
                },);

                if (Array.isArray(dataSets)) {
                    dispatch({ type: TYPES.GET_KPI_MIMO_CHART_SUCCESS, payload: { dataSets, dateArray: lstDate } });
                }
            } else {
                console.log('err');
                dispatch({ type: TYPES.GET_KPI_MIMO_CHART_FAIL, payload: { message: data ? data : "Lỗi hệ thống" } });
            }
        } catch (e) {

            dispatch({ type: TYPES.GET_KPI_MIMO_CHART_FAIL, payload: { message: "Lỗi hệ thống" } });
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

export const selecteCell = (index, value) => {
    return async (dispatch) => {
        try {
            var lst = store.getState().kpiState.listKpiOss;
            lst[index].selected = value;
            dispatch({ type: TYPES.SELECT_ITEM_OSS, payload: lst });

        } catch (e) {
            throw e;
        }
    };
};


export const fetchTrendKPIConfig = (body) => {
    return async (dispatch) => {
        try {
            // dispatch({ type: TYPES.GET_LIST_PROVINCE });
            const lstObject = await getTrendKPIConfig(body);
            dispatch({ type: TYPES.GET_LIST_TREND_KPI_CONFIG, payload: lstObject.data && lstObject.data.length ? lstObject.data : [] });
        } catch (e) {
        }
    };
};