import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useUser } from '../context/UserContext';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import RoleSelectScreen from '../screens/RoleSelectScreen';
import BuyerNavigator from './BuyerNavigator';
import SellerNavigator from './SellerNavigator';
import ProductDetailsScreen from '../screens/buyer/ProductDetailsScreen';
import CheckoutScreen from '../screens/buyer/CheckoutScreen';
import OrderSuccessScreen from '../screens/buyer/OrderSuccessScreen';

const Stack = createNativeStackNavigator();

// ─── ROOT NAVIGATION ──────────────────────────────────────────────────
// We show different screens depending on auth state:
//   no user        -> Splash -> Login
//   user, no role  -> RoleSelect (buyer or seller onboarding)
//   buyer          -> Buyer tabs + product/checkout flow
//   seller         -> Seller tabs
export default function RootNavigator() {
  const { user, role } = useUser();

  let screens;
  if (user == null) {
    screens = (
      <>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </>
    );
  } else if (role == null) {
    screens = <Stack.Screen name="RoleSelect" component={RoleSelectScreen} />;
  } else if (role === 'buyer') {
    screens = (
      <>
        <Stack.Screen name="Buyer" component={BuyerNavigator} />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetailsScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
      </>
    );
  } else {
    screens = <Stack.Screen name="Seller" component={SellerNavigator} />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      {screens}
    </Stack.Navigator>
  );
}
