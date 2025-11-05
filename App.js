// App.js

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import React, { createContext, useEffect, useState } from "react";
import { Alert, Platform } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

// — User Screens —
import Budget from "./screen/Budget";
import CartScreen from "./screen/CartScreen";
import CategoryScreen from "./screen/CategoryScreen";
import GetStartedScreen from "./screen/GetStartedScreen";
import Guests from "./screen/Guests";
import IntroScreen from "./screen/IntroScreen";
import Login from "./screen/Login";
import MainPage from "./screen/MainPage";
import MapScreen from "./screen/MapScreen"; // ✅ Tambahan baru
import ProfileUser from "./screen/ProfileUser";
import RSVPForm from './screen/RSVPForm'; // ✅ nama component mesti sama
import RSVPGuestForm from './screen/RSVPGuestForm';
import MyOnlyWeddingEventList from './screen/MyOnlyWeddingEventList';
import EditWeddingEvent from "./screen/EditWeddingEvent";

 // Guna file RSVPForm.js sebagai content
import SignUp from "./screen/SignUp";
import TaskList from "./screen/TaskList";
import TestButton from './screen/TestButton'; // nak test sahaja
import VendorLists from "./screen/VendorLists";
import WeddingEventListForGuest from "./screen/WeddingEventListForGuest";
import WelcomeScreen from "./screen/WelcomeScreen";


// — Vendor Screens —
import EditVendorProduct from "./screen/EditVendorProduct";
import ManageBooking from "./screen/ManageBooking";
import ReviewForm from "./screen/ReviewForm";
import VendorBookings from "./screen/VendorBookings";
import VendorDetailScreen from "./screen/VendorDetailScreen";
import VendorMainPage from "./screen/VendorMainPage";
import VendorMyProducts from "./screen/VendorMyProducts";
import VendorProfile from "./screen/VendorProfile";
import VendorUploadScreen from "./screen/VendorUploadScreen";

// — Admin Screens —
import AdminDrawerNavigator from "./screen/AdminDrawerNavigator";

// — Order Screen —
import OrderScreen from "./screen/OrderScreen";

// — Notifikasi —
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export const NotificationContext = createContext();

async function registerForPushNotificationsAsync() {
  let token;
  if (Constants.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      Alert.alert("Permission Denied", "Push notifications not allowed.");
      return;
    }
    const { data } = await Notifications.getExpoPushTokenAsync();
    token = data;
  } else {
    console.warn("Push notifications require a physical device.");
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  return token;
}

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function UserTabs() {
  const { badgeCount } = React.useContext(NotificationContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: "home",
            Guests: "account-group",
            Budget: "currency-usd",
            Analytics: "chart-bar",
            Vendors: "store",
          };
          return <Icon name={icons[route.name]} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#CDA7A0",
        tabBarInactiveTintColor: "#AB9390",
        tabBarStyle: { backgroundColor: "#FFF8F6" },
      })}
    >
      <Tab.Screen name="Home" component={MainPage} options={{ tabBarBadge: badgeCount > 0 ? badgeCount : undefined }} />
      <Tab.Screen name="Guests" component={Guests} />
      <Tab.Screen name="Budget" component={Budget} />
      <Tab.Screen name="Analytics" component={TaskList} />
      <Tab.Screen name="Vendors" component={VendorLists} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [badgeCount, setBadgeCount] = useState(0);

  useEffect(() => {
    registerForPushNotificationsAsync();
    const sub1 = Notifications.addNotificationReceivedListener(() => {
      setBadgeCount((c) => c + 1);
    });
    const sub2 = Notifications.addNotificationResponseReceivedListener(() => {});
    return () => {
      sub1.remove();
      sub2.remove();
    };
  }, []);

  return (
    <NotificationContext.Provider value={{ badgeCount, setBadgeCount }}>
<NavigationContainer>
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Intro" component={IntroScreen} />
    <Stack.Screen name="GetStarted" component={GetStartedScreen} />
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="Login" component={Login} />
    <Stack.Screen name="SignUp" component={SignUp} />
    <Stack.Screen name="MainApp" component={UserTabs} />
    <Stack.Screen name="VendorLists" component={VendorLists} />
    <Stack.Screen name="VendorMain" component={VendorMainPage} />
    <Stack.Screen name="ManageBooking" component={ManageBooking} />
    <Stack.Screen name="VendorBookings" component={VendorBookings} />
    <Stack.Screen name="VendorUpload" component={VendorUploadScreen} />
    <Stack.Screen name="VendorProfile" component={VendorProfile} />
    <Stack.Screen name="VendorMyProducts" component={VendorMyProducts} />
    <Stack.Screen name="EditVendorProduct" component={EditVendorProduct} />
    <Stack.Screen name="AdminDrawer" component={AdminDrawerNavigator} />
    <Stack.Screen name="Cart" component={CartScreen} />
    <Stack.Screen name="ProfileUser" component={ProfileUser} />
    <Stack.Screen name="CategoryScreen" component={CategoryScreen} />
    <Stack.Screen name="VendorDetailScreen" component={VendorDetailScreen} />
    <Stack.Screen name="Order" component={OrderScreen} />
    <Stack.Screen name="ReviewForm" component={ReviewForm} />
    <Stack.Screen name="RSVPForm" component={RSVPForm} />
    <Stack.Screen name="MapScreen" component={MapScreen} />
    <Stack.Screen name="CreateWeddingEvent" component={RSVPForm} />
    <Stack.Screen name="WeddingEventListForGuest" component={WeddingEventListForGuest} />
    <Stack.Screen name="TestButton" component={TestButton} /> 
    <Stack.Screen name="RSVPGuestForm" component={RSVPGuestForm} />
    <Stack.Screen name="MyOnlyWeddingEventList" component={MyOnlyWeddingEventList} />
    <Stack.Screen name="EditWeddingEvent" component={EditWeddingEvent} />


  </Stack.Navigator>
</NavigationContainer>

    </NotificationContext.Provider>
  );
}
