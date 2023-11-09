import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    processColor,
} from 'react-native';
import update from 'immutability-helper';
import _ from 'lodash';
import { LineChart } from 'react-native-charts-wrapper';
import { useSelector } from 'react-redux';

const KpiMimoChart = () => {
    const kpiState = useSelector((state) => state.kpiState);
    const [chartData, setChartData] = useState({
        data: {},
        legend: {
            enabled: true,
            textSize: 12,
            form: 'SQUARE',
            formSize: 14,
            xEntrySpace: 0,
            yEntrySpace: 10,
            formToTextSpace: 10,
            wordWrapEnabled: true,
            maxSizePercent: 0.5,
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
        yAxis: { left: { axisMaximum: 100 }, right: { enabled: false } },
        xAxis: {
            valueFormatter: ['ALo','em à','anh đây'],
            granularityEnabled: true,
            granularity: 1,
            axisMaximum: 3,
            axisMinimum: 0,
            // centerAxisLabels: true,
            labelCount: 10,
            position: "BOTTOM",
            yOffset:10,
            labelRotationAngle: -45
        },
    });
    // console.log(kpiState.rangeX);
    useEffect(() => {
        const size = 80;
        setChartData(
            update(chartData, {
                data: {
                    $set: {
                        dataSets: [...kpiState.kpiMimoChartData],
                    },
                },
                xAxis:{
                    $set: {
                        valueFormatter: [...kpiState.rangeX],
                        axisMaximum: kpiState.rangeX.length
                    },
                }
            })
        );
    }, [kpiState.loading]);

    return (
        <View style={styles.container}>
            <View style={styles.chartContainer}>
                <LineChart
                    style={styles.chart}
                    data={chartData.data}
                    chartDescription={{ text: 'KPI CHART',textSize: 14 }}
                    legend={chartData.legend}
                    marker={chartData.marker}
                    // drawGridBackground={true}
                    // borderColor={processColor("red")}
                    borderWidth={1}
                    drawBorders={true}
                    yAxis={chartData.yAxis}
                    xAxis={chartData.xAxis}
                    // onChange={(event) => console.log(event.nativeEvent)}
                // ref="chart"
                />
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
        flex: 1,
    },
});

export default KpiMimoChart;
