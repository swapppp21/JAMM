import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Text } from 'react-native';
import PeopleScreen from '../screens/PeopleScreen';
import JammsScreen from '../screens/JammsScreen';
import { colors } from '../theme/colors';
import { placeholderStyles, tabNavigatorScreenOptions, tabBarBadgeStyle } from './TabNavigatorStyles';

const Tab = createBottomTabNavigator();

const PlaceholderScreen = ({ route }) => {
    return (
        <View style={placeholderStyles.container}>
            <Text style={placeholderStyles.text}>{route.name} Screen</Text>
        </View>
    );
};

const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={tabNavigatorScreenOptions}>
            <Tab.Screen
                name="People"
                component={PeopleScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="people" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Jamms"
                component={JammsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="glass-cocktail" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Requests"
                component={PlaceholderScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="mail" color={color} size={size} />
                    ),
                    tabBarBadge: 1,
                    tabBarBadgeStyle: tabBarBadgeStyle,
                }}
            />
            <Tab.Screen
                name="Chats"
                component={PlaceholderScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="chatbubbles" color={color} size={size} />
                    ),
                    tabBarBadge: 23,
                    tabBarBadgeStyle: tabBarBadgeStyle,
                }}
            />
        </Tab.Navigator>
    );
};

export default TabNavigator;
