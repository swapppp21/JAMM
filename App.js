import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import RootNavigator from './app/navigation/RootNavigator';
import useFontsLoader from './app/hooks/useFontsLoader';
import { JammsProvider } from './app/hooks/useJammsStore';
import SplashScreenComponent from './app/screens/SplashScreen';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const fontsLoaded = useFontsLoader();
  const [showCustomSplash, setShowCustomSplash] = useState(true);
  const [canStartAnimation, setCanStartAnimation] = useState(false);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync().catch(() => { });
      setCanStartAnimation(true);
    }
  }, [fontsLoaded]);

  return (
    <SafeAreaProvider style={{ backgroundColor: '#ffffff' }}>
      <JammsProvider>
        <NavigationContainer>
          <RootNavigator />
          <StatusBar style="dark" />
        </NavigationContainer>
      </JammsProvider>

      {showCustomSplash && (
        <SplashScreenComponent
          start={canStartAnimation}
          onFinish={() => setShowCustomSplash(false)}
        />
      )}
    </SafeAreaProvider>
  );
}
