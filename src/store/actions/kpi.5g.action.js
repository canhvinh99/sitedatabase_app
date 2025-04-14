import { processColor, Platform } from 'react-native';
import { filterCellName, getAllCell5g, getCellData, getCellData5g, getTrendKPIConfig } from '../../services/kpi.service.js';
import { TYPES } from '../types.js';
import { convertDMYHMS, generateRandomColor, isValid } from '../../utils/helper.js';
import configureStore from '../index.js';
const { store } = configureStore();

export const fetchAllCell5g = (body, getNew) => {
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI_5G });
            const { data } = await getAllCell5g(body);
            // console.log(data);
            if (getNew) {
                for (var x = 0; x < data.length; x++) {
                    for (var y = 0; y < store.getState().kpiState.listKpi5G.length; y++) {
                        if (data[x].cellName == store.getState().kpiState.listKpi5G[y].cellName
                            && data[x].nodeId == store.getState().kpiState.listKpi5G[y].nodeId
                            && data[x].euTranCell == store.getState().kpiState.listKpi5G[y].euTranCell) {
                            data[x].selected = store.getState().kpiState.listKpi5G[y].selected;
                        }
                    }
                }
            }

            if (data && Array.isArray(data)) {
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_5G_SUCCESS, payload: data });
            } else {
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_5G_SUCCESS, payload: [] });
            }
        } catch (e) {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI_5G_SUCCESS, payload: [] });
            throw e;
        }
    };
};
const COLOR_SHOW = ["#ff0000", '#05f599', '#ffa200', '#44ff00', '#00fffb', '#002fff', '#fbff00', '#aa00ff', '#f505d9', "#ff0000", '#05f599', '#ffa200', '#44ff00', '#00fffb', '#002fff', '#fbff00', '#aa00ff', '#f505d9', "#ff0000", '#05f599', '#ffa200', '#44ff00', '#00fffb', '#002fff', '#fbff00', '#aa00ff', '#f505d9'];

export const fetchCellData5g = (body, trendKpiConfig) => {
    console.log(trendKpiConfig);

    var lstDataChart = store.getState().kpiState.kpiMimo5gChartData;
    return async (dispatch) => {
        try {
            dispatch({ type: TYPES.GET_ALL_CELL_KPI_5G });
            const { data, errorCode } = await getCellData5g(body);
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
                                case 'thrput dl':
                                    if (isValid(items[i].thrputDl)) {
                                        values.push({
                                            x: 1, y: items[i].thrputDl,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].thrputDl + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'mimo dl rank1':
                                    if (isValid(items[i].dlRank1)) {
                                        values.push({
                                            x: 1, y: items[i].dlRank1,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].dlRank1 + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'endc cdr':
                                    if (isValid(items[i].snDropRate)) {
                                        values.push({
                                            x: 1, y: items[i].snDropRate,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].snDropRate + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'endc ssr':
                                    if (isValid(items[i].snAdditionSr)) {
                                        values.push({
                                            x: 1, y: items[i].snAdditionSr,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].snAdditionSr + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'mimo dl rank2':
                                    if (isValid(items[i].dlRank2)) {
                                        values.push({
                                            x: 1, y: items[i].dlRank2,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].dlRank2 + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'mimo dl rank3':
                                    if (isValid(items[i].dlRank3)) {
                                        values.push({
                                            x: 1, y: items[i].dlRank3,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].dlRank3 + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'mimo dl rank4':
                                    if (isValid(items[i].dlRank4)) {
                                        values.push({
                                            x: 1, y: items[i].dlRank4,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].dlRank4 + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'tu rbsym':
                                    if (isValid(items[i].tu)) {
                                        values.push({
                                            x: 1, y: items[i].tu,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].tu + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'inter sgnb change sr':
                                    if (isValid(items[i].interSgnbChangeSr)) {
                                        values.push({
                                            x: 1, y: items[i].interSgnbChangeSr,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].interSgnbChangeSr + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                case 'intra sgnb change sr':
                                    if (isValid(items[i].intraSgnbChangeSr)) {
                                        values.push({
                                            x: 1, y: items[i].intraSgnbChangeSr,
                                            collectTime: items[i].collectTime,
                                            marker: items[i].cellName + "\n" + items[i].intraSgnbChangeSr + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                        });
                                    }
                                    break;
                                    case 'rtwp':
                                        if (isValid(items[i].rtwp)) {
                                            values.push({
                                                x: 1, y: items[i].rtwp,
                                                collectTime: items[i].collectTime,
                                                marker: items[i].cellName + "\n" + items[i].rtwp + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                            });
                                        }
                                        break;
                                        case 'nr ps traffic':
                                            if (isValid(items[i].psTraffic)) {
                                                values.push({
                                                    x: 1, y: items[i].psTraffic,
                                                    collectTime: items[i].collectTime,
                                                    marker: items[i].cellName + "\n" + items[i].psTraffic + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
                                                });
                                            }
                                            break;
                                            case 'max user':
                                                if (isValid(items[i].maxUser)) {
                                                    values.push({
                                                        x: 1, y: items[i].maxUser,
                                                        collectTime: items[i].collectTime,
                                                        marker: items[i].cellName + "\n" + items[i].maxUser + (" " + trendKpiConfig?.unit ?? "") + "\n" + items[i].labelTime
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
                    dispatch({ type: TYPES.GET_KPI_MIMO_5G_CHART_SUCCESS, payload: { dataSets, dateArray: lstDate } });
                }
            } else {
                console.log('err');
                dispatch({ type: TYPES.GET_KPI_MIMO_5G_CHART_FAIL, payload: { message: data ? data : "Lỗi hệ thống" } });
            }
        } catch (e) {

            dispatch({ type: TYPES.GET_KPI_MIMO_5G_CHART_FAIL, payload: { message: "Lỗi hệ thống" } });
            throw e;
            // dispatch({ type: TYPES.GET_CELL_DATA_KPI_SUCCESS, payload: [] });
        }
    };
};

// export const fetchFilterCellName = (body) => {
//     return async (dispatch) => {
//         try {
//             dispatch({ type: TYPES.GET_FILTER_CELL_NAME_5G });
//             const { data } = await filterCellName(body);
//             if (data && Array.isArray(data)) {
//                 dispatch({ type: TYPES.GET_FILTER_CELL_NAME_SUCCESS_5G, payload: data });
//             } else {
//                 dispatch({ type: TYPES.GET_FILTER_CELL_NAME_SUCCESS_5G, payload: [] });
//             }
//         } catch (e) {
//             dispatch({ type: TYPES.GET_FILTER_CELL_NAME_SUCCESS_5G, payload: [] });
//             throw e;
//         }
//     };
// };

export const selecteCell5g = (index, value) => {
    return async (dispatch) => {
        try {
            var lst = store.getState().kpiState.listKpi5G;
            lst[index].selected = value;
            dispatch({ type: TYPES.SELECT_ITEM_OSS_5G, payload: lst });

        } catch (e) {
            throw e;
        }
    };
};


// export const fetchTrendKPIConfig5g = (body) => {
//     return async (dispatch) => {
//         try {
//             // dispatch({ type: TYPES.GET_LIST_PROVINCE });
//             const lstObject = await getTrendKPIConfig(body);
//             dispatch({ type: TYPES.GET_LIST_TREND_KPI_CONFIG, payload: lstObject.data && lstObject.data.length ? lstObject.data : [] });
//         } catch (e) {
//         }
//     };
// };

