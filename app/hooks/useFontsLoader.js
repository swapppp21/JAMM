import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const useFontsLoader = () => {
    const [fontsLoaded] = useFonts({
        'AlbertSans-Black': require('../../assets/fonts/AlbertSans-Black.ttf'),
        'AlbertSans-Bold': require('../../assets/fonts/AlbertSans-Bold.ttf'),
        'AlbertSans-ExtraBold': require('../../assets/fonts/AlbertSans-ExtraBold.ttf'),
        'AlbertSans-ExtraLight': require('../../assets/fonts/AlbertSans-ExtraLight.ttf'),
        'AlbertSans-Light': require('../../assets/fonts/AlbertSans-Light.ttf'),
        'AlbertSans-Medium': require('../../assets/fonts/AlbertSans-Medium.ttf'),
        'AlbertSans-Regular': require('../../assets/fonts/AlbertSans-Regular.ttf'),
        'AlbertSans-SemiBold': require('../../assets/fonts/AlbertSans-SemiBold.ttf'),
        'AlbertSans-Thin': require('../../assets/fonts/AlbertSans-Thin.ttf'),
    });

    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    return fontsLoaded;
};

export default useFontsLoader;
