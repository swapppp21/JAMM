import React from 'react';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { Platform, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const PickerWheel = ({ isVisible, mode, date, onConfirm, onCancel }) => {
    const styles = StyleSheet.create({
        modalIOS: {
            justifyContent: 'center',
        },
        pickerContainerIOS: {
            width: '86%',
            alignSelf: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: 18,
            paddingVertical: 8,
            overflow: 'hidden',
            shadowColor: '#000',
            shadowOpacity: 0.12,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 10 },
            elevation: 6,
        },
    });

    return (
        <DateTimePickerModal
            isVisible={isVisible}
            mode={mode}
            date={date}
            onConfirm={onConfirm}
            onCancel={onCancel}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            minuteInterval={1}
            is24Hour={false}
            locale="en-US"
            isDarkModeEnabled={false}
            themeVariant="light"
            pickerContainerStyleIOS={styles.pickerContainerIOS}
            confirmTextIOS="Done"
            cancelTextIOS="Cancel"
            backdropColor={colors.backdrop}
            backdropOpacity={0.5}
            modalStyleIOS={styles.modalIOS}
            modalPropsIOS={{ presentationStyle: 'overFullScreen' }}
            textColor={colors.neutral[900]}
        />
    );
};

export default PickerWheel;
