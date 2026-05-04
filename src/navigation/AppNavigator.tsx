import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Home, Compass, CalendarRange } from 'lucide-react-native';

import { HomeScreen } from '../screens/HomeScreen';
import { DepartmentsScreen } from '../screens/DepartmentsScreen';
import { DepartmentDetailsScreen } from '../screens/DepartmentDetailsScreen';
import { EventsScreen } from '../screens/EventsScreen';
import { theme } from '../styles/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const IS_WEB = Platform.OS === 'web';

const TabIcon = ({ IconComponent, focused }: { IconComponent: any; focused: boolean }) => (
  <View style={[tabStyles.iconWrap, focused && tabStyles.iconWrapActive]}>
    <IconComponent 
      size={20} 
      color={focused ? theme.colors.primary : theme.colors.textMuted} 
      strokeWidth={focused ? 2.5 : 2}
    />
  </View>
);

const DepartmentsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="DepartmentsList" component={DepartmentsScreen} />
    <Stack.Screen name="DepartmentDetails" component={DepartmentDetailsScreen} />
  </Stack.Navigator>
);

export const AppNavigator = () => (
  <NavigationContainer>
    <View style={tabStyles.appContainer}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          // Floating glass pill at the bottom for mobile, hidden on web
          tabBarStyle: IS_WEB ? { display: 'none' } : tabStyles.tabBar,
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: '#a1a1aa',
          tabBarPosition: 'bottom',
          tabBarShowLabel: false, // Hide labels for a cleaner look
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ tabBarLabel: 'Home', tabBarIcon: ({ focused }) => <TabIcon IconComponent={Home} focused={focused} /> }}
        />
        <Tab.Screen
          name="Departments"
          component={DepartmentsStack}
          options={{ tabBarLabel: 'Programs', tabBarIcon: ({ focused }) => <TabIcon IconComponent={Compass} focused={focused} /> }}
        />
        <Tab.Screen
          name="Events"
          component={EventsScreen}
          options={{ tabBarLabel: 'Events', tabBarIcon: ({ focused }) => <TabIcon IconComponent={CalendarRange} focused={focused} /> }}
        />
      </Tab.Navigator>
    </View>
  </NavigationContainer>
);

const tabStyles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  tabBar: {
    position: 'absolute',
    backgroundColor: 'rgba(9, 9, 11, 0.75)', // Glass dark
    borderTopWidth: 0,
    borderBottomWidth: 0,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    height: 64,
    bottom: 24,
    alignSelf: 'center',
    width: 240, // Compact pill width
    borderRadius: 32,
    paddingBottom: 0,
    paddingTop: 0,
    paddingHorizontal: 12,
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
  },
  tabLabel: { 
    display: 'none',
  },
  iconWrap: { 
    width: 48, 
    height: 48, 
    borderRadius: 24, 
    justifyContent: 'center', 
    alignItems: 'center',
    marginTop: 8, // Center vertically
  },
  iconWrapActive: { 
    backgroundColor: 'rgba(249,115,22,0.15)', // Subtle orange glow
  },
});
