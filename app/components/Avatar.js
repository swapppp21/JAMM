import React from 'react';
import { Image, View, StyleSheet } from 'react-native';

const Avatar = ({ source, size = 40, borderWidth = 0, borderColor = 'transparent' }) => {
    return (
        <View
            style={[
                styles.container,
                {
                    width: size,
                    height: size,
                    borderWidth: borderWidth,
                    borderColor: borderColor,
                },
            ]}
            accessibilityLabel="User avatar"
        >
            <Image source={source} style={{ width: size, height: size }} resizeMode="cover" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 9999,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default Avatar;
