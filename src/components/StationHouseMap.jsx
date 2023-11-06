import CheckBox from '@react-native-community/checkbox';
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker, Polygon, Callout } from 'react-native-maps';
import { useDispatch, useSelector } from 'react-redux';
var isDay = new Date()
const StationHouseMap = ({ propData, searchBody, listCoordinates, listCellSectorOfStationHouse }) => {
    const dispatch = useDispatch();
    const [map, setMap] = useState(null);
    const cellSectorState = useSelector((state) => state.cellSectorState);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { admin } = useSelector((state) => state.authState);
    const authState = useSelector((state) => state.authState);
    const [listPolygon, setListPolygon] = useState(listCellSectorOfStationHouse.reduce((accumulator, currentItem) => {
        if (!accumulator.some(item => item.cellColor == currentItem.cellColor)) {
            // if (currentItem.cellColor != currentItem.otherColor) {
            accumulator.push({ ...currentItem, selected: false });
            // }
        }
        return accumulator;
    }, []));
    const [temListCoordinates, setTemListCoordinates] = useState([...listCoordinates]);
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
    const selectBrand = (index) => {
        var calList = listPolygon;
        calList[index].selected = !calList[index].selected;
        setListPolygon(calList);
        if (calList.find(obj => obj.selected == true)) {
            setTemListCoordinates([...listCoordinates.filter((item) => {
                return calList.find(obj => obj.selected == true && item.colorAzimuth == obj.cellColor);
            })]);
        } else {
            setTemListCoordinates([...listCoordinates]);
        }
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
                                    <CheckBox value={item.selected} onChange={() => selectMap(index)} />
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
                    latitude: parseFloat(propData.latitude),
                    longitude: parseFloat(propData.longitude),
                    latitudeDelta: 0.04,
                    longitudeDelta: 0.04,
                }}
                provider='google'
                mapType={mapType}
            >
                {temListCoordinates.length ?
                    (
                        temListCoordinates.map((item, index) => {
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
                        })
                    ) : null
                }
            </MapView>
            {listPolygon.length ?
                <View style={styles.legendContainer}>
                    {listPolygon
                        .map((item, index) => {
                            return (
                                <TouchableOpacity style={[styles.legendItem, { backgroundColor: item.selected ? "#e5e6e3" : null }]} key={index} onPress={() => { selectBrand(index) }}>
                                    <View style={[styles.legendColor, { backgroundColor: item.cellColor }]} />
                                    <Text>{item.mappingLabel == 1 ? item.technology + "_" + item.frequencyBand : item.technology}</Text>
                                </TouchableOpacity>
                            )
                        })}
                    {/* {listCellSectorOfStationHouse.find(item => item.cellColor == item.otherColor) ?
                    <TouchableOpacity style={[styles.legendItem, { backgroundColor: indexBand == 372493126 ? "#e5e6e3" : null }]} onPress={() => { selectBrand(372493126) }}>
                        <View style={[styles.legendColor, { backgroundColor: listCellSectorOfStationHouse[0].otherColor }]} />
                        <Text>{languageData.OTHER+" ("+otherBand()+")"}</Text>
                    </TouchableOpacity>
                    : null
                } */}
                </View> : null}
        </View>
    );
};
export default StationHouseMap;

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
        marginBottom: 5,
        marginHorizontal: 5,
        padding: 3
    },
    legendColor: {
        width: 20,
        height: 20,
        marginRight: 5,
        borderWidth: 0.2
    },
});
