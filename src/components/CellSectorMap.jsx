import React, { useState, useEffect } from 'react';
import CheckBox from '@react-native-community/checkbox';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker, Polygon, Callout } from 'react-native-maps';
import { Formik } from 'formik'; // You can use Formik for forms in React Native
import { TranslateService } from '@ngx-translate/core'; // Note: This library may not be directly compatible with React Native
import { useDispatch, useSelector } from 'react-redux';
import { getLstCellSector } from '../store/actions/cellsector.action';
import { convert } from '../utils/helper';
import { colors, sizes } from '../constants/theme';
var isDay = new Date();

const CellSectorMap = ({ propData, searchBody, listCoordinates }) => {
    const dispatch = useDispatch();
    const [map, setMap] = useState(null);
    const cellSectorState = useSelector((state) => state.cellSectorState);
    const [listPolygon, setListPolygon] = useState([]);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { admin } = useSelector((state) => state.authState);

    const authState = useSelector((state) => state.authState);
    const [mapType, setMapType] = useState('satellite');
    const [showOption, setShowOption] = useState(false);
    const [listMapTypes, setListMapTypes] = useState([
        { name: languageData.STANDARD, type: 'standard', selected: false },
        { name: languageData.SATELLITE, type: 'satellite', selected: true },
        { name: languageData.HYBIRD, type: 'hybrid', selected: false },
        { name: languageData.TERRANIN, type: 'terrain', selected: false }
    ]);
    const selectMap = (index) => {
        var calList = listMapTypes.map((item) => ({ ...item, selected: false }));
        calList[index].selected = true;
        setListMapTypes(calList);
        setMapType(calList[index].type);
    };
    return (
        <View style={{ flex: 1, borderWidth: 1 }}>
            <TouchableOpacity
                style={{ position: 'absolute', zIndex: 1 }}
                onPress={() => {
                    setShowOption(!showOption)
                }}
            >
                <Text style={{ backgroundColor: 'white', padding: 10 }}>
                    {languageData.VIEW_MODE}
                </Text>
                <View style={{ display: showOption ? 'flex' : 'none' }}>
                    {
                        listMapTypes.map((item, index) => {
                            return <TouchableOpacity key={index} style={{ flexDirection: 'row', backgroundColor: 'white' }} onPress={() => { selectMap(index) }}>
                                {showOption && (
                                    <CheckBox value={item.selected} onChange={() => selectMap(index)}/>
                                )}
                                <Text style={{ padding: 10 }}>
                                    {item.name}
                                </Text>
                            </TouchableOpacity>
                        })
                    }
                </View>
            </TouchableOpacity>
            <MapView
                style={{ flex: 1 }}
                initialRegion={{
                    latitude: parseFloat(listCoordinates[0].fanSectorPath[0].latitude),
                    longitude: parseFloat(listCoordinates[0].fanSectorPath[0].longitude),
                    latitudeDelta: 0.04,
                    longitudeDelta: 0.04,
                }}
                provider='google'
                mapType={mapType}
            >
                {listCoordinates.length ?
                    (listCoordinates.map((item, index) => {
                        return (
                            <View key={index}>
                                <Marker coordinate={item.fanSectorPath[0]}>
                                    <Callout style={{ borderRadius: 20 }}>
                                        <Text>{item.cellInfo.cellCode}</Text>
                                    </Callout>
                                </Marker>
                                <Polygon key={index}
                                    coordinates={item.fanSectorPath}
                                    strokeColor={item.colorAzimuth}
                                    strokeWidth={0.5}
                                    fillColor={item.colorAzimuth}
                                />
                            </View>
                        )
                    }))
                    : null}
            </MapView>
            <View style={styles.legendContainer}>
                {/* {cellSectorState.listCellSector.reduce((accumulator, currentItem) => {
                    if (!accumulator.some(item => item.cellColor == currentItem.cellColor)) {
                        if (currentItem.cellColor != currentItem.otherColor) {
                            accumulator.push(currentItem);
                        }
                    }
                    return accumulator;
                }, [])
                    .map((item, index) => {
                        return (
                            <View style={styles.legendItem} key={index}>
                                <View style={[styles.legendColor, { backgroundColor: item.cellColor }]} />
                                <Text>{item.mappingLabel == 1 ? item.technology + "_" + item.frequencyBand : item.technology}</Text>
                            </View>
                        )
                    })} */}
                {listCoordinates.length > 0 ?
                    <View style={styles.legendItem}>
                        <View style={[styles.legendColor, { backgroundColor: (propData.cellColor == propData.otherColor) ? propData.otherColor : propData.cellColor }]} />
                        {/* <Text>{propData.cellColor == propData.otherColor ? propData.technology+"_"+languageData.OTHER : (propData.mappingLabel == 1 ? propData.technology + "_" + propData.frequencyBand : propData.technology)}</Text> */}
                        <Text>{propData.technology + "_" + propData.frequencyBand }</Text>
                    </View>
                    : null
                }
            </View>
        </View>
    );
};
export default CellSectorMap;

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        flexDirection: 'row',
    },
    map: {
        flex: 1,
    },
    legendContainer: {
        backgroundColor: 'white',
        padding: 10,
        flexWrap: 'wrap',
        flexDirection: 'row',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5, marginHorizontal: 5
    },
    legendColor: {
        width: 20,
        height: 20,
        marginRight: 5,
        borderWidth: 0.2
    },
});
