import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image, ImageBackground,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform, Alert
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Container from '../components/Container.jsx';
import TopNavigation from '../components/TopNavigation.jsx';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import { colors, sizes } from '../constants/theme';
import authActions from '../store/actions/auth.action.js';
import { TYPES } from '../store/types.js';
import CText from '../components/Text.jsx';
import Icon from 'react-native-vector-icons/Feather';
import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import IconEntypo from 'react-native-vector-icons/Entypo';
import IconIonicons from 'react-native-vector-icons/Ionicons';
import Divider from '../components/Divider.jsx';
import SizedBox from '../components/SizedBox.jsx';
import icons from '../constants/icons.js';
import { VI } from '../store/vi.js';
import { EN } from '../store/vi.js';
import { LA } from '../store/la.js';
import { getLstProvince } from '../store/actions/location.action.js';
import VersionCheck from 'react-native-version-check';
import { Linking } from 'react-native';

var isDay = new Date();
function HomeScreen({ navigation }) {
  const { languageData, code, name, flag } = useSelector((state) => state.languageState);
  const authState = useSelector((state) => state.authState);
  const { listProvince } = useSelector((state) => state.locationState);
  const dispatch = useDispatch();
  const [query, setQuery] = useState('');
  const [displayComboBox, setDisplayComboBox] = useState(true);
  const [fileResponse, setFileResponse] = useState([]);
  const [appVersionCH, setAppVersionCH] = useState();
  const [visibleModalLang, setVisibleModalLang] = useState(false);

  const { reportCountry } = useSelector((state) => state.reportState);
  useEffect(() => {
    dispatch(getLstProvince());
    dispatch({ type: TYPES.RE_SET_LANGUAGE });
    // VersionCheck.getLatestVersion({
    //   provider: Platform.OS == 'android' ? 'playStore' : 'appStore'
    // })
    //   .then(latestVersion => {
    //     if (latestVersion != VersionCheck.getCurrentVersion()) {
    //       Alert.alert(languageData.NOTIFICATION, languageData.UPDATE_APP, [
    //         {
    //           text: languageData.UPDATE,
    //           onPress: async () => {
    //             await AsyncStorage.removeItem('token');
    //             dispatch(authActions.logOut());
    //             Platform.OS == 'android' ? Linking.openURL('https://play.google.com/store/apps/details?id=com.sitedatabase&pli=1') : Linking.openURL('https://apps.apple.com/us/app/sitedatabase/id6449591156') ;
    //           },
    //         }
    //       ]);
    //     }
    //   });
    VersionCheck.needUpdate()
      .then(async res => {
        console.log(res.isNeeded);    // true
        if (res.isNeeded) {
          Alert.alert(languageData.NOTIFICATION, languageData.UPDATE_APP, [
            {
              text: languageData.UPDATE,
              onPress: async () => {
                await AsyncStorage.removeItem('token');
                dispatch(authActions.logOut());
                Platform.OS == 'android' ? Linking.openURL('https://play.google.com/store/apps/details?id=com.sitedatabase&pli=1') : Linking.openURL('https://apps.apple.com/us/app/sitedatabase/id6449591156');
              },
            }
          ]);
        }
      });
  }, []);
  const langList = [
    {
      code: 'vi', name: "Tiếng Việt", data: VI, flag: icons.vietnam
    },
    {
      code: 'en', name: "English", data: EN, flag: icons.uk
    },
    {
      code: 'la', name: "ພາສາລາວ", data: LA, flag: icons.laos
    },
  ];
  return (
    <Container style={style.container}>
      <TopNavigation
        style={{ backgroundColor: '#f49e2b' }}
        // title='UNITEL'
        rightAction={
          <TopNavigationIcon
            icon='log-out'
            style={{ backgroundColor: colors.primary, marginRight: sizes.padding }}
            color={colors.white}
            size={30}
            // backgroundColor={colors.white}
            onPress={async () => { await AsyncStorage.removeItem('token'); dispatch(authActions.logOut()); }}
          />
        }
        leftAction={
          <TouchableOpacity onPress={() => { setVisibleModalLang(true) }} style={{ paddingHorizontal: sizes.padding }}>
            <Image
              source={flag}
              style={{ width: sizes.width / 10, height: sizes.height / 20, justifyContent: 'center', alignItems: 'center' }}
            />
          </TouchableOpacity>
        }
      />

      <ImageBackground
        style={{ flex: 1 }}
        source={require("../assets/images/bg_home.png")}
      // blurRadius={1}
      >

        <View style={style.main}>
          <View style={style.imageContainer}>
            <Image style={style.image} source={require("../assets/images/unitel_show.png")} />
            {/* <CText style={{ fontSize: 16, color: "white", fontWeight: "bold" }}>
              {authState.userName}
            </CText> */}
            <CText type='bold' size={20} label={authState.userFullName} color={'white'} />
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
              <IconFontAwesome name={'user-circle-o'} color={colors.white} size={15} style={{ paddingRight: 5 }} />
              <CText type='bold' size={16} label={authState.userName} color={'white'} />
            </View>
            {/* <CText type='bold' size={16} label={authState.email} color={'white'} /> */}
          </View>

          <View style={style.middleSectionTextContainer}>

            <View style={style.middleSectionText}>
              <View style={{ flex: 1 }}>
                <IconFontAwesome name={'phone'} color={colors.white} size={15} style={style.toptext} />
              </View>
              <View style={{ flex: 1 }}>
                <CText type='bold' size={13} label={authState.phoneNumber} color={'white'} style={style.bottomtext} />
              </View>
            </View>
            <View style={[style.middleSectionText, { flex: 1.3 }]}>
              <View style={{ flex: 1 }}>
                <IconEntypo name={'mail'} color={colors.white} size={15} style={style.toptext} />
              </View>
              <View style={{ flex: 1 }}>
                <CText type='bold' size={13} label={authState.email} color={'white'} style={style.bottomtext} />
              </View>
            </View>
            <View style={[style.middleSectionText, { borderRightWidth: 0 }]}>
              <View style={{ flex: 1 }}>
                <IconEntypo name={'location'} color={colors.white} size={15} style={style.toptext} />
              </View>
              <View style={{ flex: 1 }}>
                <CText type='bold' size={13} label={authState.userProvinceName} color={'white'} style={style.bottomtext} />
              </View>
            </View>
            {/* <View style={[style.middleSectionText, { borderRightWidth: 0 }]}>
              <CText type='bold' size={13} label={authState.userProvinceName} color={'white'} style={style.bottomtext} />
            </View> */}
          </View>
        </View>
        <SizedBox height={50} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
          <TouchableOpacity style={{ height: sizes.width / 3, width: sizes.width / 3, borderColor: colors.white, borderWidth: 2, borderRadius: 20, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ff8330' }}
            onPress={() => { navigation.navigate('StationHouseScreen') }}
          >
            <View style={[style.toptext, { flex: 2, justifyContent: 'center', alignItems: 'center' }]}>
              <IconMaterialCommunityIcons name={'transmission-tower'} color={colors.white} size={40} />
            </View>
            <CText type='bold' size={13} label={languageData.STATION_HOUSE_DATA} color={'white'} style={[style.bottomtext, { flex: 1, justifyContent: 'center', alignItems: 'center' }]} />
          </TouchableOpacity>
          <TouchableOpacity style={{ height: sizes.width / 3, width: sizes.width / 3, borderColor: colors.white, borderWidth: 2, borderRadius: 20, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ff8330' }}
            onPress={() => { navigation.navigate('CellSectorScreen') }}
          >
            <View style={[style.toptext, { flex: 2, justifyContent: 'center', alignItems: 'center' }]}>
              <IconIonicons name={'cellular'} color={colors.white} size={40} style={style.toptext} />
            </View>
            <CText type='bold' size={13} label={languageData.CELL_SECTOR_DATA} color={'white'} style={[style.bottomtext, { flex: 1, justifyContent: 'center', alignItems: 'center' }]} />
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', paddingTop: sizes.width / 9 }}>
          <TouchableOpacity style={{ height: sizes.width / 3, width: sizes.width / 3, borderColor: colors.white, borderWidth: 2, borderRadius: 20, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ff8330' }}
            onPress={() => { navigation.navigate('KpiOssScreen') }}
          >
            <View style={[style.toptext, { flex: 2, justifyContent: 'center', alignItems: 'center' }]}>
              <IconMaterialCommunityIcons name={'transmission-tower'} color={colors.white} size={40} />
            </View>
            <CText type='bold' size={13} label={languageData.STATION_HOUSE_DATA} color={'white'} style={[style.bottomtext, { flex: 1, justifyContent: 'center', alignItems: 'center' }]} />
          </TouchableOpacity>
          <TouchableOpacity style={{ height: sizes.width / 3, width: sizes.width / 3, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }}
            // onPress={() => { navigation.navigate('CellSectorScreen') }}
          >
            <View style={[style.toptext, { flex: 2, justifyContent: 'center', alignItems: 'center' }]}>
              {/* <IconIonicons name={'cellular'} color={colors.white} size={40} style={style.toptext} /> */}
            </View>
            {/* <CText type='bold' size={13} label={languageData.CELL_SECTOR_DATA} color={'white'} style={[style.bottomtext, { flex: 1, justifyContent: 'center', alignItems: 'center' }]} /> */}
          </TouchableOpacity>
        </View>
      </ImageBackground>
      <Modal animationType='slide' transparent={true} visible={visibleModalLang}>
        <View style={style.modalContainer}>
          <View style={style.modalWrap}>
            <View style={style.modalHeader}>
              <CText numberOfLines={4} size={15}>
                {languageData.CHOOSE_LANGUAGE}
              </CText>
              <TouchableOpacity
                style={{}}
                onPress={() => { setVisibleModalLang(false); }}
              >
                <Icon name='x' size={30} color={colors.red} />
              </TouchableOpacity>
            </View>
            <Divider style={{ marginHorizontal: sizes.padding }} />

            <FlatList
              contentContainerStyle={{
                marginHorizontal: sizes.padding,
              }}
              data={langList}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => {
                return (
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={style.itemContain}
                    onPress={() => { setVisibleModalLang(false); dispatch({ type: TYPES.CHOOSE_LANGUAGE, payload: { item } }); }}
                  >
                    <SizedBox height={8} />
                    <CText numberOfLines={4} size={15}>
                      {item.name}
                    </CText>
                    <SizedBox height={4} />
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </Container>
  );
}
const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: colors.primary
  },
  parent1: {
    padding: 5
  },
  parent2: {
    flex: 2,
    backgroundColor: 'green'
  },
  input: {
    fontSize: 14,
    fontFamily: 'HelveticaNeue-Medium',
    fontWeight: '600',
    flex: 1,
    color: colors.dark,
  },
  child_row: {
    flexDirection: 'row',
    height: sizes.height / 16,
    paddingHorizontal: 5
  },
  itemContain: {
    marginVertical: sizes.base,
    justifyContent: 'space-between'
  },
  imageContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: sizes.width / 4,
    height: sizes.width / 4,
    borderRadius: 100,
    marginBottom: 5,
    borderWidth: 2,
    borderColor: colors.white,
    resizeMode: 'contain',
    backgroundColor: '#ffffff'
  },
  middleSectionTextContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 20,
    height: 40
  },
  middleSectionText: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRightColor: colors.white,
    borderRightWidth: 1,
    paddingHorizontal: 5
  },
  toptext: {
    color: colors.white,
    fontWeight: "bold",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomtext: {
    color: colors.white,
    fontWeight: "bold",
    justifyContent: "center",
    alignItems: "center",
    textAlign: 'center'
  },
  buttonMove: { height: sizes.width / 3, width: sizes.width / 3, borderColor: colors.white, borderWidth: 2, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modalWrap: {
    width: sizes.width * 0.9,
    height: sizes.height * 0.5,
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
  },
});

export default HomeScreen;