import React, { useState, useRef } from 'react';
import Container from '../components/Container.jsx';
import TopNavigation from '../components/TopNavigation.jsx';
import Box from '../components/Box.jsx';
import Divider from '../components/Divider.jsx';
import SizedBox from '../components/SizedBox.jsx';
import { colors, sizes } from '../constants/theme.js';
import CText from '../components/Text.jsx';
import { KeyboardAvoidingView, Platform, ScrollView, TextInput, TouchableOpacity, View, Image, Modal, SafeAreaView, ActivityIndicator, StyleSheet } from 'react-native';
import Button from '../components/Button.jsx';
import { useSelector, useDispatch } from 'react-redux';
import { cancelOrder } from '../services/order.service.js';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import OrderRow from '../components/OrderRow.jsx';
import { Icons } from '../components/Icons';
import Icon from 'react-native-vector-icons/Feather.js';
import { convert, mappingColorStatus, mappingResolveStatus, mappingStatus } from '../utils/helper.js';
import { TYPES } from '../store/types.js';
import StationHouseMap from '../components/StationHouseMap.jsx';
import ImageViewer from 'react-native-image-zoom-viewer';
import FastImage from 'react-native-fast-image';
import { Toast } from 'react-native-toast-message/lib/src/Toast.js';
import { getLstStationHouse } from '../store/actions/stationhouse.action.js';
import Input from '../components/Input.jsx';
import CellSectorMap from '../components/CellSectorMap.jsx';
import { approveAndRejectCellSector } from '../services/cellsector.service.js';
import { getLstCellSector } from '../store/actions/cellsector.action.js';
var isDay = new Date();

export default function CellSectorDetailScreen({ navigation, route }) {
    const { staffInformation } = useSelector((state) => state.authState);
    const { item, searchBody, listCoordinates } = route.params;
    const [loading, setLoading] = useState(false);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { admin } = useSelector((state) => state.authState);

    const authState = useSelector((state) => state.authState);
    const dispatch = useDispatch();
    const [listImage, setListImage] = useState([]);
    const [reasonRefuse, setReasonRefuse] = useState();

    const [image, setImage] = useState([]);
    const [visibleModalImage, setVisibleModalImage] = useState(false);
    const [visibleModalReason, setVisibleModalReason] = useState(false);
    const [indexImg, setIndexImg] = useState(0);
    const imageRef = useRef(null);

    React.useEffect(() => {
        dispatch({ type: TYPES.RE_SET_LANGUAGE });
        var lst = [];
        // setListImage([{ url: item.imageCoordinatesColumn, imageName: languageData.IMAGE_COORDINATES_COLUMN },
        // { url: item.imageColumn, imageName: languageData.IMAGE_COLUMN },
        // { url: item.imageStationHouse, imageName: languageData.IMAGE_STATION_HOUSE }]);

        lst.push({ url: item.imageAnten, imageName: languageData.IMAGE_ANTEN });
        lst.push({ url: item.imageAzimuth, imageName: languageData.IMAGE_AZIMUTH });
        if (item.imageMechanicalTilt) {
            lst.push({ url: item.imageMechanicalTilt, imageName: languageData.IMAGE_MECHANICAL_TILT });
        }
        if (item.imageElectricTilt) {
            lst.push({ url: item.imageElectricTilt, imageName: languageData.IMAGE_ELECTRIC_TILT });
        }
        setListImage([...lst]);

    }, []);
    const approveOrRejectPress = async (status) => {
        try {
            if (status == 2 && !reasonRefuse) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_REASON_REFUSE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setVisibleModalReason(false);
                setLoading(false);
                return;
            }
            var body = {
                id: item.id,
                status: status,
                reasonRefuse: reasonRefuse,
                userName: authState.userName
            }
            setLoading(true);
            console.log(body);
            const data = await approveAndRejectCellSector(body);
            setLoading(false);
            if (data.errorCode == 1) {
                setVisibleModalReason(false);
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: status == 2 ? languageData.REJECT_FAILED : languageData.APPROVE_FAILED,
                    autoHide: true,
                    visibilityTime: 2000
                });
                return;
            }
            Toast.show({
                type: 'success',
                text1: languageData.NOTIFICATION,
                text2: status == 2 ? languageData.REJECT_SUCCESS : languageData.APPROVE_SUCCESS,
                autoHide: true,
                visibilityTime: 2000
            });
            setVisibleModalReason(false);
            dispatch(getLstCellSector(searchBody));
            navigation.goBack();
        } catch (e) {
            setVisibleModalReason(false);
            setLoading(false);
            Toast.show({
                type: 'error',
                text1: languageData.NOTIFICATION,
                text2: languageData.SYSTEM_ERROR,
                autoHide: true,
                visibilityTime: 2000
            });
            throw e;
        }
    };

    return (
        <KeyboardAvoidingView
            style={{
                flex: 1,
            }}
            behavior={Platform.OS === 'ios' ? 'padding' : ''}
        >
            <SafeAreaView style={{ flex: 1 }}>
                <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
                    <TopNavigation
                        style={{ paddingHorizontal: sizes.padding, backgroundColor: '#f49e2b' }}
                        title={languageData.CELL_SECTOR_DETAIL}
                        colorTitle={colors.white}
                        leftAction={
                            (
                                <TouchableOpacity onPress={() => { navigation.goBack() }}>
                                    <Icon name={"chevron-left"} size={30} color={colors.white} />
                                </TouchableOpacity>
                            )
                        }
                    />
                    <Divider />
                    <SizedBox height={sizes.padding} />
                    <View style={{ marginHorizontal: sizes.padding }}>
                        <OrderRow iconType={Icons.Ionicons} iconName={'cellular'} label={languageData.CELL_CODE} value={item.cellCode} />
                        <OrderRow iconType={Icons.MaterialCommunityIcons} iconName={'transmission-tower'} label={languageData.STATION_HOUSE_CODE} value={item.stationHouseCode} />
                        <OrderRow iconType={Icons.Entypo} iconName='network' label={languageData.NETWORK_TECH} value={item.technology} />
                        <OrderRow iconType={Icons.AntDesign} iconName='infocirlce' label={languageData.SECTOR} value={item.sector} />
                        <OrderRow iconType={Icons.Fontisto} iconName='heartbeat-alt' label={languageData.FREQUENCY_BAND} value={item.frequencyBand} />
                        <OrderRow iconType={Icons.MaterialIcons} iconName='height' label={languageData.ANTEN_HIGHT_COLUMN} value={item.antenHightColumn} />
                        <OrderRow iconType={Icons.MaterialIcons} iconName='height' label={languageData.ANTEN_HIGHT_LAND} value={item.antenHightLand} />
                        <OrderRow iconType={Icons.MaterialCommunityIcons} iconName='angle-right' label={languageData.AZIMUTH} value={item.azimuth} />
                        {item.mechanicalTilt ? <OrderRow iconType={Icons.MaterialCommunityIcons} iconName='image-filter-tilt-shift' label={languageData.MECHANICAL_TILT} value={item.mechanicalTilt} /> : null}
                        {item.electricTilt ? <OrderRow iconType={Icons.MaterialCommunityIcons} iconName='image-filter-tilt-shift' label={languageData.ELECTRIC_TILT} value={item.electricTilt} /> : null}
                        <OrderRow iconType={Icons.MaterialCommunityIcons} iconName='antenna' label={languageData.ANTEN_TYPE} value={item.antenType} />
                        {item.groupProblemName ? <OrderRow iconType={Icons.MaterialCommunityIcons} iconName='alert' label={languageData.GROUP_PROBLEM} value={item.groupProblemName} color={colors.red} /> : null}
                        {item.problem ? <OrderRow iconType={Icons.MaterialCommunityIcons} iconName='alert' label={languageData.PROBLEM} value={item.problem} color={colors.red} /> : null}
                        {item.longitude ? <OrderRow iconType={Icons.Entypo} iconName='location' label={languageData.LONGITUDE} value={item.longitude} /> : null}
                        {item.latitude ? <OrderRow iconType={Icons.Entypo} iconName='location' label={languageData.LATITUDE} value={item.latitude} /> : null}
                        <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.CREATED_BY} value={item.createdBy} />
                        <OrderRow iconType={Icons.FontAwesome} iconName='calendar' label={languageData.CREATED_DATE} value={item.createdDatetime} />
                        {authState.admin ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.LAST_UPDATED_BY} value={item.lastUpdatedBy} /> : null}
                        <OrderRow iconType={Icons.FontAwesome} iconName='calendar' label={languageData.LAST_UPDATE_DATE} value={item.lastUpdatedDatetime} />
                        <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.STATUS} color={mappingColorStatus(item.status)} value={mappingStatus(item.status, languageData)} />
                        {(item.approvedBy && item.status == "3") ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.APPROVE_BY} color={mappingColorStatus(item.status)} value={item.approvedBy} /> : null}
                        {(item.approvedDatetime && item.status == "3") ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.APPROVE_DATETIME} color={mappingColorStatus(item.status)} value={item.approvedDatetime} /> : null}
                        {(item.rejectBy && item.status == "2") ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.REJECT_BY} color={mappingColorStatus(item.status)} value={item.rejectBy} /> : null}
                        {(item.rejectDatetime && item.status == "2") ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.REJECT_DATETIME} color={mappingColorStatus(item.status)} value={item.rejectDatetime} /> : null}
                        {item.resolveStatus ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.RESOLVE_STATUS} color={mappingColorStatus(item.resolveStatus)} value={mappingResolveStatus(item.resolveStatus, languageData)} /> : null}
                        {(item.lastUpdatedBy && item.resolveStatus == "3") ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.APPROVE_PROCESS_BY} color={mappingColorStatus(item.resolveStatus)} value={item.lastUpdatedBy} /> : null}
                        {(item.lastUpdatedDatetime && item.resolveStatus == "3") ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.APPROVE_PROCESS_DATETIME} color={mappingColorStatus(item.resolveStatus)} value={item.lastUpdatedDatetime} /> : null}
                        {(item.lastUpdatedBy && item.resolveStatus == "2") ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.REJECT_PROCESS_BY} color={mappingColorStatus(item.resolveStatus)} value={item.lastUpdatedBy} /> : null}
                        {(item.lastUpdatedDatetime && item.resolveStatus == "2") ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.REJECT_PROCESS_DATETIME} color={mappingColorStatus(item.resolveStatus)} value={item.lastUpdatedDatetime} /> : null}
                        {(item.reasonRefuse && (item.status == "2" || item.resolveStatus == '2')) ? <OrderRow iconType={Icons.FontAwesome} iconName='user-circle-o' label={languageData.REASON_REFUSE} color={mappingColorStatus(item.status == 3 ? item.resolveStatus : item.status)} value={item.reasonRefuse} /> : null}
                    </View>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {
                            listImage ?
                                listImage.map((item, index) => (
                                    <TouchableOpacity key={index} style={{ marginVertical: sizes.base, width: sizes.width / 2 - 10, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 5 }}
                                        onPress={() => {
                                            setIndexImg(index);
                                            setVisibleModalImage(true);
                                        }}
                                    >
                                        <Image
                                            source={{
                                                uri: item.url,
                                                cache: 'reload',
                                            }}
                                            style={{
                                                backgroundColor: colors.lightGray, width: '100%',
                                                height: 200,
                                            }}
                                            resizeMode='contain'
                                        />
                                        <CText size={16} style={{ textAlign: 'center' }}>{item.imageName}</CText>
                                    </TouchableOpacity>
                                ))
                                : null
                        }
                    </View>
                    {listCoordinates[0].fanSectorPath[0].latitude && listCoordinates[0].fanSectorPath[0].longitude ?
                        <View style={{ height: sizes.height / 2, width: sizes.width, padding: 15 }}>
                            <CellSectorMap propData={item} searchBody={searchBody} listCoordinates={listCoordinates} />
                        </View>
                        : null
                    }
                    <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', display: (authState.admin && item.status != 3) ? "flex" : "none" }}>
                        <Button
                            style={{ width: sizes.width / 3, backgroundColor: colors.blue, height: sizes.height / 20 }}
                            size='small'
                            onPress={() => { approveOrRejectPress(3) }}
                            loading={loading}
                            label={languageData.APPROVE}
                        />
                        <Button
                            style={{ width: sizes.width / 3, backgroundColor: colors.red, height: sizes.height / 20 }}
                            size='small'
                            onPress={() => { setVisibleModalReason(true) }}
                            loading={loading}
                            label={languageData.REJECT}
                        />
                    </View>
                    <SizedBox height={sizes.padding} />

                </ScrollView>
                <Modal
                    visible={visibleModalImage}
                    transparent={true}
                    onRequestClose={() => { setVisibleModalImage(!visibleModalImage), setImage([]) }}
                    statusBarTranslucent
                >
                    <ImageViewer
                        style={{ height: sizes.height / 2, width: sizes.width }}
                        imageUrls={listImage}
                        index={indexImg}
                        onSwipeDown={() => {
                            setVisibleModalImage(!visibleModalImage), setImage([])
                        }}
                        loadingRender={() => {
                            return <View style={{ width: '100%' }}>
                                <ActivityIndicator
                                    color={'grey'}
                                    size="large"
                                    style={{
                                        height: sizes.height,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                /></View>
                        }}
                        renderHeader={() => {
                            return <SafeAreaView style={{ zIndex: 1, position: 'absolute', right: 10, top: 10 }}>
                                <TouchableOpacity style={{ justifyContent: 'center', alignItems: 'center' }} onPress={() => { setVisibleModalImage(!visibleModalImage), setImage([]) }} >
                                    <Icon size={30} color='white' name="x" type='material' />
                                </TouchableOpacity >
                            </SafeAreaView>
                        }}
                        renderImage={(props) => {
                            return <FastImage
                                ref={imageRef}
                                style={{ flex: 1, width: '100%', height: "100%" }}
                                source={{
                                    uri: props.source.uri,
                                    priority: FastImage.priority.high,
                                }}
                                resizeMode={FastImage.resizeMode.contain}
                                defaultSource={require('../assets/images/pls_wait.png')}
                            />
                        }}
                        enableSwipeDown={true}
                    />
                </Modal>
                <Modal animationType='slide' transparent={true} visible={visibleModalReason}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalWrap}>
                            <View style={styles.modalHeader}>
                                <CText size={15} type='bold' >{languageData.REASON_REFUSE}<CText size={20} color={'red'} type='bold' > *</CText></CText>
                                <TouchableOpacity
                                    style={{}}
                                    onPress={() => { setVisibleModalReason(false); }}
                                >
                                    <Icon name='x' size={30} color={colors.red} />
                                </TouchableOpacity>
                            </View>
                            <Divider style={{ marginHorizontal: sizes.padding }} />
                            <View style={{ flex: 1 }} >
                                <View style={{ flex: 2, paddingHorizontal: 10 }}>
                                    <Input
                                        value={reasonRefuse}
                                        onChangeText={setReasonRefuse}
                                        placeholder={languageData.TYPING_REASON}
                                        multiline={true}
                                    // placeholderTextColor={colors.gray}
                                    // ref={inputRef}
                                    />
                                </View>
                                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                    <Button
                                        style={{ width: sizes.width / 3, backgroundColor: colors.primary, height: sizes.height / 20 }}
                                        size='small'
                                        onPress={() => { approveOrRejectPress(2) }}
                                        loading={loading}
                                        label={languageData.CONFIRM_REJECT}
                                    />
                                </View>

                            </View>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}
const styles = StyleSheet.create({
    modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
    modalWrap: {
        width: sizes.width * 0.9,
        height: sizes.height * 0.3,
        backgroundColor: colors.white,
        borderRadius: sizes.radius / 1.5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.0,
        elevation: 12,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        margin: sizes.padding,
        alignItems: 'center',
    }
});
