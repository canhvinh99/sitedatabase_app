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

const KpiMimoChart = () => {
    const [chartData, setChartData] = useState({
        data: {},
        legend: {
            enabled: true,
            textColor: processColor('red'),
            textSize: 12,
            form: 'SQUARE',
            formSize: 14,
            xEntrySpace: 10,
            yEntrySpace: 5,
            formToTextSpace: 5,
            wordWrapEnabled: true,
            maxSizePercent: 0.5,
            custom: {
                colors: [processColor('red'), processColor('red')],
                labels: ['REFER', 'USER'],
            },
        },
        marker: {
            enabled: true,
            markerColor: processColor('#F0C0FF8C'),
            textColor: processColor('white'),
            markerFontSize: 14,
        },
        selectedEntry: "",
        yAxis: { left: { axisMaximum: 120 }, right: { enabled: false } }
    });

    useEffect(() => {
        const size = 80;
        setChartData(
            update(chartData, {
                data: {
                    $set: {
                        dataSets: [{
                            values: [
                                { x: 1, y: 1, marker: "a very long long long long long long long long \nmarker at top left" },
                                { x: 2, y: 2, marker: "eat eat eat, never\n stop eat" },
                                { x: 3, y: 3, marker: "" },
                                { x: 5, y: 5, marker: "test top center marker" },
                                { x: 67, y: 67, marker: "eat more" },
                                { x: 91, y: 90, marker: "your are overweight, eat less" },
                                { x: 100, y: 110, marker: "test top right marker" },
                                { x: 120, y: 5, marker: "t1" },
                                { x: 123, y: 67, marker: "2" },
                                { x: 130, y: 90, marker: "3" },
                                { x: 140, y: 110, marker: "4" }
                            ],
                            label: 'refer',
                            config: {
                                lineWidth: 1,
                                drawValues: true,
                                circleRadius: 5,
                                highlightEnabled: true,
                                drawHighlightIndicators: true,
                                color: processColor('blue'),
                                drawFilled: true,
                                valueTextSize: 10,
                                fillColor: processColor('blue'),
                                fillAlpha: 45,
                                // valueFormatter: "$###.0",
                                circleColor: processColor('blue'),
                            },
                        }, {
                            values: [
                                { x: 1, y: 110, marker: "a very long long long long long long long long \nmarker at top left" },
                                { x: 20, y: 90, marker: "eat eat eat, never\n stop eat" },
                                { x: 40, y: 60, marker: "" },
                                { x: 65, y: 110, marker: "test top center marker" },
                                { x: 70, y: 80, marker: "eat more" },
                                { x: 90, y: 90, marker: "your are overweight, eat less" },
                                { x: 95, y: 100, marker: "test top center marker" },
                                { x: 150, y: 110, marker: "test top right marker" }
                            ],
                            label: 'user',
                            config: {
                                lineWidth: 1,
                                drawValues: true,
                                circleRadius: 5,
                                highlightEnabled: true,
                                drawHighlightIndicators: true,
                                color: processColor('red'),
                                drawFilled: true,
                                valueTextSize: 10,
                                fillColor: processColor('red'),
                                fillAlpha: 45,
                                // valueFormatter: "$###.0",
                                circleColor: processColor('red'),
                            },
                        }],
                    },
                },
            })
        );
    }, []);

    const randomParabolaValues = (size) => {
        return _.times(size, (index) => {
            return { x: index, y: index * index };
        });
    };

    const handleSelect = (event) => {
        let entry = event.nativeEvent;
        if (entry == null) {
            setChartData({ ...chartData, selectedEntry: null });
        } else {
            setChartData({ ...chartData, selectedEntry: JSON.stringify(entry) });
        }

        console.log(event.nativeEvent);
    };

    return (
        <View style={styles.container}>
            <View style={{ height: 80 }}>
                <Text> selected entry</Text>
                <Text> {chartData.selectedEntry}</Text>
            </View>

            <View style={styles.chartContainer}>
                <LineChart
                    style={styles.chart}
                    data={chartData.data}
                    chartDescription={{ text: '' }}
                    legend={chartData.legend}
                    marker={chartData.marker}
                    drawGridBackground={true}
                    borderColor={processColor("red")}
                    borderWidth={1}
                    drawBorders={true}
                    yAxis={chartData.yAxis}
                    onSelect={handleSelect}
                    onChange={(event) => console.log(event.nativeEvent)}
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
