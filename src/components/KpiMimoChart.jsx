import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    processColor, Color
} from 'react-native';
import update from 'immutability-helper';
import _ from 'lodash';
import { LineChart } from 'react-native-charts-wrapper';
import { useSelector } from 'react-redux';
import CText from './Text';
import languageReducer from '../store/reducers/language.reducer';
import { sizes } from '../constants/theme';

const KpiMimoChart = (props) => {
    const kpiState = useSelector((state) => state.kpiState);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);

    const [chartData, setChartData] = useState({
        data: {},
        legend: {
            enabled: false,
            // textSize: 10,
            // form: 'SQUARE',
            // formSize: 14,
            // xEntrySpace: 10,
            // yEntrySpace: 5,
            // formToTextSpace: 20,
            // wordWrapEnabled: true,
            // maxSizePercent:1,
            // custom: {
            //     colors: [processColor('red'), processColor('red')],
            //     labels: ['REFER', 'USER'],
            // },
        },
        marker: {
            enabled: true,
            markerColor: processColor('black'),
            textColor: processColor('white'),
            markerFontSize: 14,
        },
        selectedEntry: "",
        yAxis: {
            left: {
                axisMaximum: 110, axisMinimum: -10, granularity: 20, drawAxisLine: true,
                limitLines:
                    props?.target ? [
                        {
                            limit: parseInt(props?.target),
                            label: `${languageData.TARGET} ${parseInt(props?.target)}${props?.trendKpiConfig?.unit ? " " + props?.trendKpiConfig?.unit : ""}`,
                            lineColor: processColor('green'),
                            lineWidth: 2,
                            valueTextColor: processColor('green'),
                            lineDashPhase: 0,
                        },
                    ] : []
            },
            right: { enabled: false }
        },
        xAxis: {
            valueFormatter: ['ALo', 'Blo', 'Clo'],
            granularityEnabled: true,
            granularity: 1,
            axisMaximum: 3,
            axisMinimum: 0,
            textSize: 8,
            // centerAxisLabels: true,
            labelCount: 10,
            position: "BOTTOM",
            yOffset: 0,
            labelRotationAngle: -45,
            drawAxisLine: true,
        },
    });

    useEffect(() => {
        const size = 80;
        setChartData(
            update(chartData, {
                data: {
                    $set: {
                        dataSets: [...kpiState.kpiMimoChartData],
                    },
                },
                xAxis: {
                    $set: {
                        ...chartData.xAxis,
                        valueFormatter: kpiState.rangeX ? [...kpiState.rangeX] : [1, 2, 3],
                        axisMaximum: kpiState.rangeX ? kpiState.rangeX.length : 3
                    },
                },
                yAxis: {
                    left: {
                        $set: {
                            ...chartData.yAxis.left,
                            axisMaximum: (kpiState.kpiMimoChartData[0]?.maxY ?? 0) > (props?.target ?? 0) ? (kpiState.kpiMimoChartData[0]?.maxY ?? 0) + 10 : (props?.target ?? 0) + 10,
                            axisMinimum: (kpiState.kpiMimoChartData[0]?.minY ?? 0) < (props?.target ?? 0) ? (kpiState.kpiMimoChartData[0]?.minY ?? 0) - 10 : (props?.target ?? 0) - 10,
                            limitLines: props?.target
                                ? [
                                    {
                                        limit: parseInt(props?.target),
                                        label: `${languageData.TARGET} ${parseInt(props?.target)}${props?.trendKpiConfig?.unit ? " " + props?.trendKpiConfig?.unit : ""}`,
                                        lineColor: processColor('green'),
                                        lineWidth: 2,
                                        valueTextColor: processColor('green'),
                                        lineDashPhase: 0,
                                    },
                                ]
                                : []
                        }
                    }
                }
            })
        );
    }, [kpiState.loading]);
    return (
        <View style={styles.container}>
            <View style={styles.chartContainer}>
                {
                    !kpiState.errorMessage
                        ? <LineChart
                            style={styles.chart}
                            data={chartData.data}
                            chartDescription={{
                                text: `KPI ${props?.trendKpiConfig?.name}${props?.trendKpiConfig?.unit ? ` (${props?.trendKpiConfig?.unit})` : ""}`,
                                textSize: 10
                            }}
                            legend={chartData.legend}
                            marker={chartData.marker}
                            borderWidth={1}
                            drawBorders={true}
                            yAxis={chartData.yAxis}
                            xAxis={chartData.xAxis}
                        // scaleYEnabled={false}
                        />
                        :
                        <View style={{ marginVertical: 20, marginHorizontal: 10 }}>
                            <CText label={kpiState.errorMessage} style={{ textAlign: 'center' }} type={'bold'} size={16} />
                        </View>

                }
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 5 }}>
                    {
                        kpiState.kpiMimoChartData.map((item, index) => {
                            return (
                                <View key={index} style={{ flexDirection: 'row', margin: 5, alignItems: 'center' }}>
                                    <View style={{ padding: 10, backgroundColor: item.config.colorHex, borderRadius: 5, marginHorizontal: 5 }} />
                                    <CText label={item.label} type={'bold'} size={10} />
                                </View>
                            )
                        })
                    }
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5FCFF',
    },
    chartContainer: {
        flex: 1,
    },
    chart: {
        paddingTop: 5,
        height: sizes.height * 0.55,
    },
});

export default KpiMimoChart;
