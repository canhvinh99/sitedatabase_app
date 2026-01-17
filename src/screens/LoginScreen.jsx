import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  Modal,
  FlatList,
  Alert,
  Linking,
  ScrollView
} from 'react-native';
import { TYPES } from '../store/types.js';
import { colors, fonts, sizes } from '../constants/theme';
import { useDispatch } from 'react-redux';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import CText from '../components/Text.jsx';
import SizedBox from '../components/SizedBox.jsx';
import icons from '../constants/icons.js';
import Icon from 'react-native-vector-icons/Feather.js';
import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons.js';
import { userLogin } from '../services/auth.service.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authActions from '../store/actions/auth.action.js';
import Divider from '../components/Divider.jsx';
import { useSelector } from 'react-redux';
import { VI } from '../store/vi.js';
import { EN } from '../store/vi.js';
import { LA } from '../store/la.js';
import CheckBox from '@react-native-community/checkbox';
import VersionCheck from 'react-native-version-check';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Container from '../components/Container.jsx';
import { getListCommune, getListDistrict, getListProvince } from '../services/location.service';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
function LoginScreen({ navigation }) {
  const [appVersionCH, setAppVersionCH] = useState();
  const insets = useSafeAreaInsets();

  useEffect(() => {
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
  const { languageData, code, name, flag } = useSelector((state) => state.languageState);
  const { listProvince, listDistrict, templistProvince, templistDistrict } = useSelector((state) => state.locationState);
  const { listAccount } = useSelector((state) => state.accountState);
  const { versionApp } = useSelector((state) => state.authState);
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
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  const [visiblePassword, setVisiblePassword] = useState(false);
  const [visibleModalLang, setVisibleModalLang] = useState(false);
  const [visibleModalAcc, setVisibleModalAcc] = useState(false);
  const [tapCheckBox, setTapCheckBox] = useState();
  const onLoginPressed = async () => {
    try {
      setLoading(true);
      if (username == null && password == null) {
        setError(languageData.USER_AND_PASS_NO_EMPTY);
        setLoading(false);
        return;
      }
      if (username == null) {
        setError(languageData.USER_AND_PASS_NO_EMPTY);
        setLoading(false);
        return;
      }
      if (password == null) {
        setError(languageData.PASSWORD_NO_EMPTY);
        setLoading(false);
        return;
      }
      const output = await userLogin('loginAuthenticationSiteDB', username, password);
      console.log(JSON.stringify(output));
      if (output.errorCode != 0) {
        setError(output.description);
      } else {
        if (output.data) {
          var a = null;
          if (tapCheckBox) {
            for (var i = 0; i < listAccount.length; i++) {
              if (listAccount[i].userName == username) {
                a = 1;
              }
            }
            if (a != 1) {
              const lstAcc = [{ userName: username, password: password }];
              dispatch({ type: TYPES.SAVE_ACCOUNT, payload: { lstAcc } });
            }
          }
          await AsyncStorage.setItem('token', output.data.token);
          dispatch(authActions.loginSuccess(output.data));
          navigation.navigate('Authenticated');
        } else {
          setError(languageData.NO_RESULT);
        }
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      throw e;
    }
  };

  return (
    <KeyboardAwareScrollView resetScrollToCoords={{ x: sizes.width / 2, y: sizes.height / 2 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={style.layout}
      >
        <ScrollView style={style.container} >
          <View style={{ flex: 0.10, marginTop: insets.top, justifyContent: 'flex-start', alignItems: 'flex-end' }}>
            <TouchableOpacity onPress={() => { setVisibleModalLang(true) }}>
              <Image
                source={flag}
                style={{ width: sizes.width / 10, height: sizes.height / 20, justifyContent: 'center', alignItems: 'center' }}
              />
            </TouchableOpacity>
          </View>
          <View style={style.logoContainer}>
            <Image
              source={icons.unitelLogo}
              style={{ width: sizes.width * 0.7, height: sizes.height / 7, justifyContent: 'center', alignItems: 'center' }}
            />
            <View></View>
            <SizedBox height={sizes.padding * 2} />
            <CText size={16} type='bold' color={colors.gray}>
              {languageData.LOGIN_TO_USE}
            </CText>
          </View>
          <SizedBox height={sizes.padding} />
          <View style={style.input}>
            <Input
              leftAction={
                <Icon name='user' size={30} color={colors.black} />

              }
              rightAction={
                <TouchableOpacity
                  style={style.showPassword}
                  onPress={() => {
                    setVisibleModalAcc(true)
                  }}
                >
                  <IconMaterialCommunityIcons name='account-group' size={30} color={colors.black} />

                </TouchableOpacity>
              }
              placeholder={languageData.USER_NAME}
              onChangeText={(value) => { setUsername(value); setError('') }}
              value={username}
              placeholderTextColor={colors.gray}
            />
          </View>
          <SizedBox height={sizes.padding * 2} />
          <View style={style.input}>
            <Input
              leftAction={
                <Icon name='lock' size={30} color={colors.black} />
              }
              isSecure={!visiblePassword}
              value={password}
              onChangeText={(value) => { setPassword(value); setError('') }}
              rightAction={
                <TouchableOpacity
                  style={style.showPassword}
                  onPress={() => {
                    setVisiblePassword(!visiblePassword);
                  }}
                >
                  {visiblePassword ? <Icon name='eye' size={25} color={colors.black} /> : <Icon name='eye-off' size={25} color={colors.black} />}

                </TouchableOpacity>
              }
              placeholder='******'
              placeholderTextColor={colors.gray}
            />
          </View>
          <SizedBox height={sizes.padding} />
          <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 8 }}>
            <CheckBox
              value={tapCheckBox}
              onValueChange={(newValue) => {
                setTapCheckBox(newValue);
              }}
            />
            <CText
              style={{ textAlign: 'center', paddingLeft: 5 }}
              size={16}
              type='bold'
              label={languageData.SAVE_ACC}
              color={colors.gray}
            />
          </View>
          <SizedBox height={sizes.padding} />
          {error ? (
            <CText
              style={{ textAlign: 'center' }}
              size={13}
              type='bold'
              color={colors.red}
              label={error}
            />
          ) : null}
          <SizedBox height={sizes.padding} />
          <Button
            onPress={onLoginPressed}
            loading={loading}
            label={languageData.LOGIN}
          />
        </ScrollView>
      </KeyboardAvoidingView>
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
      <Modal animationType='slide' transparent={true} visible={visibleModalAcc}>
        <View style={style.modalContainer}>
          <View style={style.modalWrap}>
            <View style={style.modalHeader}>
              <CText numberOfLines={4} size={15}>
                {languageData.LIST_ACC}
              </CText>
              <TouchableOpacity
                style={{}}
                onPress={() => { setVisibleModalAcc(false); }}
              >
                <Icon name='x' size={30} color={colors.red} />
              </TouchableOpacity>
            </View>
            <Divider style={{ marginHorizontal: sizes.padding }} />

            <FlatList
              contentContainerStyle={{
                marginHorizontal: sizes.padding,
              }}
              data={listAccount}
              keyExtractor={(item) => item.userName}
              renderItem={({ item, index }) => {
                return (
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={style.itemContain1}
                    onPress={() => { setVisibleModalAcc(false); setUsername(item.userName); setPassword(item.password) }}
                  >
                    <CText numberOfLines={4} size={17}>
                      {item.userName}
                    </CText>
                    <SizedBox height={4} />
                    <TouchableOpacity onPress={() => { dispatch({ type: TYPES.REMOVE_ACCOUNT, payload: { index } }) }}>
                      <Icon name='x' size={30} color={colors.yellow} style={{}} />
                    </TouchableOpacity>

                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </KeyboardAwareScrollView >

  );
}

const style = StyleSheet.create({
  layout: { flex: 1 },
  title: {
    ...fonts.body3,
    fontWeight: '500',
    marginTop: sizes.base * 2,
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    paddingHorizontal: sizes.padding * 2,
    backgroundColor: colors.white,
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: sizes.width / 4,
  },
  showPassword: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    height: sizes.height / 14
  },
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
  itemContain: {
    marginVertical: sizes.base,
    justifyContent: 'space-between'
  },
  itemContain1: {
    marginVertical: sizes.base,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 10
  }
});

export default LoginScreen;
