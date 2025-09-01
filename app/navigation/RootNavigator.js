import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import CreateJammModal from '../screens/modals/CreateJammModal';

const RootStack = createNativeStackNavigator();

const RootNavigator = () => {
    return (
        <RootStack.Navigator>
            <RootStack.Group>
                <RootStack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
            </RootStack.Group>
            <RootStack.Group screenOptions={{ presentation: 'modal' }}>
                <RootStack.Screen name="CreateJammModal" component={CreateJammModal} options={{ headerShown: false }} />
            </RootStack.Group>
        </RootStack.Navigator>
    );
};

export default RootNavigator;
