import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const letters = ['J', 'A', 'M', 'M'];

const SplashScreen = ({ start = false, onFinish }) => {
    const fadeAnim = useRef(new Animated.Value(1)).current;

    const letterAnims = useRef(
        letters.map(() => ({
            opacity: new Animated.Value(0),
            scale: new Animated.Value(0.5),
            translateY: new Animated.Value(20),
        }))
    ).current;

    useEffect(() => {
        if (!start) return;

        let idx = 0;
        const showNext = () => {
            if (idx < letters.length) {
                Animated.parallel([
                    Animated.timing(letterAnims[idx].opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
                    Animated.timing(letterAnims[idx].scale, { toValue: 1, duration: 300, useNativeDriver: true }),
                    Animated.timing(letterAnims[idx].translateY, { toValue: 0, duration: 300, useNativeDriver: true }),
                ]).start(() => {
                    idx += 1;
                    setTimeout(showNext, 100);
                });
            } else {
                setTimeout(() => {
                    Animated.timing(fadeAnim, { toValue: 0, duration: 500, useNativeDriver: true })
                        .start(() => onFinish && onFinish());
                }, 600);
            }
        };

        showNext();
    }, [start, fadeAnim, letterAnims]);

    return (
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
            <LinearGradient
                colors={['#4F46E5', '#7C3AED']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                <View style={styles.letterContainer}>
                    {letters.map((letter, index) => (
                        <Animated.Text
                            key={index}
                            style={[
                                styles.letter,
                                {
                                    opacity: letterAnims[index].opacity,
                                    transform: [
                                        { scale: letterAnims[index].scale },
                                        { translateY: letterAnims[index].translateY },
                                    ],
                                },
                            ]}
                        >
                            {letter}
                        </Animated.Text>
                    ))}
                </View>
            </LinearGradient>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 9999,
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    letterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    letter: {
        fontSize: 64,
        fontWeight: 'bold',
        color: 'white',
        marginHorizontal: 4,
        textAlign: 'center',
    },
});

export default SplashScreen;
