import React, { useEffect } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  SpeedTestScreen,
  GNettrackScreen,
  HomeScreen,
  AddSpeedTestScreen,
  AddGNettrackScreen,
  EditGNettrackScreen,
  ReportToGeneralManagerScreen,
  ReportToBranchManagerScreen,
  StationHouseScreen,
  AddStationHouseScreen,
  EditStationHouseScreen,
  CellSectorScreen,
  AddCellSectorScreen,
  EditCellSectorScreen,
  StationHouseDetailScreen,
  CellSectorDetailScreen,
  KpiOssScreen,
  KpiMimoScreen, CellConfigInfoScreen
} from '../screens';
import { useSelector } from 'react-redux';
import MainStackNavigator from './MainStackNavigator.jsx';
import AuthStackNavigator from './AuthStackNavigator.jsx';
import NavigationService from '../services/navigation.service.js';
import SplashScreen from 'react-native-splash-screen';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { BaseToast, ErrorToast, SuccessToast } from 'react-native-toast-message';
const RootStack = createStackNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    border: 'transparent',
  },
};

export default function RootStackNavigator() {
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  const { isLoggedIn } = useSelector((state) => state.authState);

  const toastConfig = {
    success: (props) => (
      <SuccessToast
        {...props}
        text1Style={{
          fontSize: 17
        }}
        text2Style={{
          fontSize: 17,
          color: "green"
        }}
      />
    ),
    error: (props) => (
      <ErrorToast
        {...props}
        text1Style={{
          fontSize: 17
        }}
        text2Style={{
          fontSize: 17,
          color: "red"
        }}
      />
    ),
    tomatoToast: ({ text1, props }) => (
      <View style={{ height: 60, width: '100%', backgroundColor: 'tomato' }}>
        <Text>{text1}</Text>
        <Text>{props.uuid}</Text>
      </View>
    )
  };
  return (
    <NavigationContainer
      theme={theme}
      ref={(navigationRef) =>
        NavigationService.setTopLevelNavigator(navigationRef)
      }
    >
      <RootStack.Navigator
        screenOptions={{
          headerShown: false
        }}>
        {isLoggedIn ? (
          <>
            {
              <>
                <RootStack.Screen
                  name="Authenticated"
                  component={MainStackNavigator}
                />
                <RootStack.Screen
                  name="SpeedTestScreen"
                  component={SpeedTestScreen}
                />
                <RootStack.Screen
                  name="GNettrackScreen"
                  component={GNettrackScreen}
                />
                <RootStack.Screen
                  name="AddSpeedTestScreen"
                  component={AddSpeedTestScreen}
                />
                <RootStack.Screen
                  name="AddGNettrackScreen"
                  component={AddGNettrackScreen}
                />
                <RootStack.Screen
                  name="EditGNettrackScreen"
                  component={EditGNettrackScreen}
                />
                <RootStack.Screen
                  name="ReportToGeneralManagerScreen"
                  component={ReportToGeneralManagerScreen}
                />
                <RootStack.Screen
                  name="ReportToBranchManagerScreen"
                  component={ReportToBranchManagerScreen}
                />
                <RootStack.Screen
                  name="StationHouseScreen"
                  component={StationHouseScreen}
                />
                <RootStack.Screen
                  name="AddStationHouseScreen"
                  component={AddStationHouseScreen}
                />
                <RootStack.Screen
                  name="EditStationHouseScreen"
                  component={EditStationHouseScreen}
                />
                <RootStack.Screen
                  name="CellSectorScreen"
                  component={CellSectorScreen}
                />
                <RootStack.Screen
                  name="AddCellSectorScreen"
                  component={AddCellSectorScreen}
                />
                <RootStack.Screen
                  name="EditCellSectorScreen"
                  component={EditCellSectorScreen}
                />
                <RootStack.Screen
                  name="StationHouseDetailScreen"
                  component={StationHouseDetailScreen}
                />
                <RootStack.Screen
                  name="CellSectorDetailScreen"
                  component={CellSectorDetailScreen}
                />
                <RootStack.Screen
                  name="KpiOssScreen"
                  component={KpiOssScreen}
                />
                <RootStack.Screen
                  name="KpiMimoScreen"
                  component={KpiMimoScreen}
                />
                <RootStack.Screen
                  name="CellConfigInfoScreen"
                  component={CellConfigInfoScreen}
                />
              </>

            }
          </>
        ) : (
          <>
            <RootStack.Screen
              name="Unauthenticated"
              component={AuthStackNavigator}
            />
          </>
        )}
      </RootStack.Navigator>
      <Toast config={toastConfig} />
    </NavigationContainer>
  );
}
