import React from 'react';
import { StyleSheet, Platform} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import {
  SpeedTestScreen,
  GNettrackScreen,
  HomeScreen
} from '../screens';
import Icon2 from 'react-native-vector-icons/FontAwesome5.js';
import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons.js';
import { colors, sizes } from '../constants/theme.js';
import { useDispatch, useSelector } from 'react-redux';
import { TYPES } from '../store/types.js';
import Container from '../components/Container.jsx';
import CText from '../components/Text.jsx';
import SizedBox from '../components/SizedBox.jsx';
import Divider from '../components/Divider.jsx';
import icons from '../constants/icons.js';
import Icon from 'react-native-vector-icons/Feather.js';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import IconMaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
import { useNavigation } from '@react-navigation/native';
import TopNavigation from '../components/TopNavigation.jsx';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import { ScrollView } from 'react-native-gesture-handler';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
const TabBar = createStackNavigator();

export default function MainStackNavigator() {
  // const { items } = useSelector((state) => state.cartState);
  return (
    <TabBar.Navigator
      screenOptions={{
        tabBarHideOnKeyboard: true,
        // tabBarShowLabel: false,
        tabBarActiveTintColor: colors.primary,
        headerShown: false,
        tabBarLabelStyle: {  fontSize: Platform.OS === 'ios' ? 8 : null,
          margin: 0,
          padding: 0,  }
      }}
    >
      <TabBar.Screen
        name='HomeScreen'
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <IconMaterialIcons name='speed' size={25} color={color} />
          ),
        }}
      />
    </TabBar.Navigator>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
// import React from 'react';
// import { StyleSheet } from 'react-native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import {
//   StationHouseScreen,
//   CellSectorScreen
// } from '../screens';
// import { colors } from '../constants/theme.js';
// import { useSelector } from 'react-redux';
// import Icon from 'react-native-vector-icons/Feather.js';
// import Icon2 from 'react-native-vector-icons/AntDesign.js';
// import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons.js';


// const TabBar = createBottomTabNavigator();

// export default function MainStackNavigator() {
//   return (
//     <TabBar.Navigator
//       screenOptions={{
//         tabBarHideOnKeyboard: true,
//         // tabBarShowLabel: false,
//         tabBarActiveTintColor: colors.primary,
//         headerShown: false
//       }}
//     >
//       <TabBar.Screen
//         name='StationHouseScreen'
//         component={StationHouseScreen}
//         options={{
//           tabBarIcon: ({ color, size, focused }) => (
//             <Icon name='home' size={size} color={color} />
//           ),
//         }}
//       />
//       <TabBar.Screen
//         name='CellSectorScreen'
//         component={CellSectorScreen}
//         options={{
//           tabBarIcon: ({ color, size, focused }) => (
//             <Icon name='home' size={size} color={color} />
//           ),
//         }}
//       />
//     </TabBar.Navigator>

//   );
// }

// const styles = StyleSheet.create({
//   shadow: {
//     shadowColor: colors.primary,
//     shadowOffset: {
//       width: 0,
//       height: 10,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
// });
