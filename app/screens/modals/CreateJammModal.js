import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Platform, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { v4 as uuidv4 } from 'uuid'; // Re-add this import
import Slider from '@react-native-community/slider';

import Button from '../../components/Button';
import Chip from '../../components/Chip';
import Avatar from '../../components/Avatar';
import PickerWheel from '../../components/PickerWheel'; // Import the new PickerWheel component
import { useJammsStore } from '../../hooks/useJammsStore';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { formatDate, formatTime } from '../../utils/formatters';
import { styles } from './CreateJammModalStyles';

const activityOptions = [
    { id: 'breakfast', title: 'Breakfast' },
    { id: 'brunch', title: 'Brunch' },
    { id: 'lunch', title: 'Lunch' },
    { id: 'dinner', title: 'Dinner' },
    { id: 'coffee', title: 'Coffee' },
    { id: 'picnic', title: 'Picnic' },
    { id: 'barbecue', title: 'Barbecue' },
    { id: 'boardGames', title: 'Board Games' },
    { id: 'potluck', title: 'Potluck' },
    { id: 'bikeRide', title: 'Bike Ride' },
    { id: 'movie', title: 'Movie' },
    { id: 'roadTrip', title: 'Road Trip' },
    { id: 'karaoke', title: 'Karaoke' },
    { id: 'outdoorEvent', title: 'Outdoor Event' },
    { id: 'concert', title: 'Concert' },
    { id: 'party', title: 'Party' },
    { id: 'liveMusic', title: 'Live Music' },
    { id: 'artAndCraft', title: 'Art & Craft' },
    { id: 'volunteer', title: 'Volunteer' },
    { id: 'cooking', title: 'Cooking' },
    { id: 'healthAndFitness', title: 'Health & Fitness' },
    { id: 'themedParty', title: 'Themed Party' },
    { id: 'bookReading', title: 'Book Reading' },
    { id: 'gaming', title: 'Gaming' },
    { id: 'shopping', title: 'Shopping' },
    { id: 'natureWalking', title: 'Nature Walking' },
    { id: 'standupComedy', title: 'Standup Comedy' },
    { id: 'sightseeing', title: 'Sightseeing' },
    { id: 'petMeetup', title: 'Pet Meetup' },
    { id: 'camping', title: 'Camping' },
    { id: 'sports', title: 'Sports' },
    { id: 'workshops', title: 'Workshops' },
];

const guestOptions = [1, 2, 3, 4, 5, 6, 7];

const payingOptions = [
    { id: 'free', title: 'Free' },
    { id: 'goDutch', title: 'Go Dutch' },
    { id: 'splitBill', title: 'Split the bill' },
    { id: 'itsOnMe', title: 'It\'s on me' },
    { id: 'attendanceFee', title: 'Attendance fee applicable' },
];

const circleAvatars = [
    { id: '1', image: require('../../../assets/images/Dummy2.jpg'), type: 'Requested' },
    { id: '2', image: require('../../../assets/images/Dummy2.jpg'), type: 'Next plans' },
    { id: '3', image: require('../../../assets/images/Dummy2.jpg'), type: 'Friend' },
];

const CreateJammModal = () => {
    const navigation = useNavigation();
    const { dispatch } = useJammsStore();

    const [jammName, setJammName] = useState('');
    const [activity, setActivity] = useState(null);
    const [numGuests, setNumGuests] = useState(3);
    const [whoIsPaying, setWhoIsPaying] = useState(null);
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [dateFrom, setDateFrom] = useState(new Date());
    const [dateTo, setDateTo] = useState(new Date());
    const [mapUrl, setMapUrl] = useState('');

    // State variables for managing the visibility of different pickers
    const [isDatePickerFromVisible, setDatePickerFromVisibility] = useState(false);
    const [isTimePickerFromVisible, setTimePickerFromVisibility] = useState(false);
    const [isDatePickerToVisible, setDatePickerToVisibility] = useState(false);
    const [isTimePickerToVisible, setTimePickerToVisibility] = useState(false);

    // Handlers for confirming date/time selection
    const handleConfirmDateFrom = (selectedDate) => {
        const newDate = selectedDate || dateFrom;
        setDateFrom(newDate);
        // Ensure 'dateTo' is not before 'dateFrom'
        if (newDate > dateTo) {
            setDateTo(newDate);
        }
        hidePickers();
    };

    const handleConfirmTimeFrom = (selectedDate) => {
        const newTime = selectedDate || dateFrom;
        setDateFrom((prev) =>
            new Date(prev.getFullYear(), prev.getMonth(), prev.getDate(),
                newTime.getHours(), newTime.getMinutes(), newTime.getSeconds())
        );
        hidePickers();
    };

    const handleConfirmDateTo = (selectedDate) => {
        const newDate = selectedDate || dateTo;
        setDateTo(newDate);
        // Ensure 'dateFrom' is not after 'dateTo'
        if (newDate < dateFrom) {
            setDateFrom(newDate);
        }
        hidePickers();
    };

    const handleConfirmTimeTo = (selectedDate) => {
        const newTime = selectedDate || dateTo;
        setDateTo((prev) =>
            new Date(prev.getFullYear(), prev.getMonth(), prev.getDate(),
                newTime.getHours(), newTime.getMinutes(), newTime.getSeconds())
        );
        hidePickers();
    };

    // Handlers for canceling date/time selection
    const hidePickers = () => {
        setDatePickerFromVisibility(false);
        setTimePickerFromVisibility(false);
        setDatePickerToVisibility(false);
        setTimePickerToVisibility(false);
    };

    const showDatePickerFrom = () => {
        setDatePickerFromVisibility(true);
    };
    const showTimePickerFrom = () => {
        setTimePickerFromVisibility(true);
    };
    const showDatePickerTo = () => {
        setDatePickerToVisibility(true);
    };
    const showTimePickerTo = () => {
        setTimePickerToVisibility(true);
    };

    const validateFields = () => {
        if (jammName.length < 10) {
            Alert.alert('Validation Error', 'Jamm Name must be at least 10 characters.');
            return false;
        }
        if (!activity) {
            Alert.alert('Validation Error', 'Please select an activity.');
            return false;
        }
        if (!numGuests) {
            Alert.alert('Validation Error', 'Please select the number of guests.');
            return false;
        }
        if (!whoIsPaying) {
            Alert.alert('Validation Error', 'Please select who is paying.');
            return false;
        }
        if (location.trim() === '') {
            Alert.alert('Validation Error', 'Location cannot be empty.');
            return false;
        }
        if (description.length < 35) {
            Alert.alert('Validation Error', 'Description must be at least 35 characters.');
            return false;
        }
        if (dateTo <= dateFrom) {
            Alert.alert('Validation Error', 'To date/time must be after From date/time.');
            return false;
        }
        return true;
    };

    const handlePostJamm = () => {
        if (!validateFields()) {
            return;
        }

        const newJamm = {
            id: uuidv4(),
            title: jammName,
            hostedBy: { name: 'You', avatar: require('../../../assets/images/Dummy2.jpg') },
            category: activity.title,
            dateFrom: dateFrom,
            dateTo: dateTo,
            location: location,
            peopleCount: numGuests,
            fee: whoIsPaying.id === 'free' ? 0 : 125.00,
            description: description,
            status: 'pending',
            coverImage: require('../../../assets/images/dummy1.jpg'),
        };

        dispatch({ type: 'ADD_JAMM', payload: newJamm });
        navigation.goBack();
    };

    return (
        <View style={styles.modalContainer}>

            <ScrollView style={styles.scrollViewContent}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}
                    accessibilityLabel="Close modal">
                    <Ionicons name="close-circle" size={30} color={colors.neutral[500]} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    Create your Jamm
                </Text>

                {/* Jamm Name */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Jamm Name</Text>
                    <TextInput
                        style={styles.textInput}
                        value={jammName}
                        onChangeText={setJammName}
                        placeholder="Type here"
                        maxLength={35}
                        accessibilityLabel="Jamm Name input"
                    />
                    <Text style={styles.charCountText}>
                        Min 10 ({jammName.length}/35)
                    </Text>
                </View>

                {/* Activity */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Activity</Text>
                    <View style={styles.activityGrid}>
                        {activityOptions.map((item) => (
                            <Chip
                                key={item.id}
                                title={item.title}
                                isActive={activity && activity.id === item.id}
                                onPress={() => setActivity(activity && activity.id === item.id ? null : item)}
                                style={styles.activityChip}
                                accessibilityLabel={`Select activity: ${item.title}`}
                            />
                        ))}
                    </View>
                </View>

                {/* Number of guests */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Number of guests</Text>
                    <Slider
                        style={styles.slider}
                        minimumValue={1}
                        maximumValue={7}
                        step={1}
                        value={numGuests}
                        onValueChange={setNumGuests}
                        minimumTrackTintColor={colors.primary}
                        maximumTrackTintColor={colors.neutral[300]}
                        thumbTintColor={colors.primary}
                    />
                    <Text style={styles.sliderText}>
                        {numGuests}
                    </Text>
                </View>

                {/* Who's paying */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Who's paying</Text>
                    <View style={styles.payingOptions}>
                        {payingOptions.map((item) => (
                            <Chip
                                key={item.id}
                                title={item.title}
                                isActive={whoIsPaying && whoIsPaying.id === item.id}
                                onPress={() => setWhoIsPaying(whoIsPaying && whoIsPaying.id === item.id ? null : item)}
                                style={styles.payingPill}
                                accessibilityLabel={`Select paying option: ${item.title}`}
                            />
                        ))}
                    </View>
                </View>

                {/* Location */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Location</Text>
                    <TextInput
                        style={styles.textInput}
                        value={location}
                        onChangeText={setLocation}
                        placeholder="Type here"
                        accessibilityLabel="Location input"
                    />
                </View>

                {/* Description */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Description</Text>
                    <TextInput
                        style={[styles.textInput, styles.textArea]}
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Type here"
                        multiline
                        maxLength={150}
                        accessibilityLabel="Description input"
                    />
                    <Text style={styles.charCountText}>
                        Min 35 ({description.length}/150)
                    </Text>
                </View>

                {/* Date & Time */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Date & Time</Text>
                    <Text style={styles.dateTimeLabel}>From</Text>
                    <View style={styles.dateTimeRow}>
                        <TouchableOpacity onPress={() => showDatePickerFrom()} style={[styles.dateTimeInput, styles.textInput]}
                            accessibilityLabel="Select from date">
                            <Text style={styles.dateTimeText}>
                                {formatDate(dateFrom)}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => showTimePickerFrom()} style={[styles.dateTimeInput, styles.textInput]}
                            accessibilityLabel="Select from time">
                            <Text style={styles.dateTimeText}>
                                {formatTime(dateFrom)}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={[styles.dateTimeLabel, { marginTop: spacing.md }]}>To</Text>
                    <View style={[styles.dateTimeRow, { marginTop: spacing.sm }]}>
                        <TouchableOpacity onPress={() => showDatePickerTo()} style={[styles.dateTimeInput, styles.textInput]}
                            accessibilityLabel="Select to date">
                            <Text style={styles.dateTimeText}>
                                {formatDate(dateTo)}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => showTimePickerTo()} style={[styles.dateTimeInput, styles.textInput]}
                            accessibilityLabel="Select to time">
                            <Text style={styles.dateTimeText}>
                                {formatTime(dateTo)}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    {isDatePickerFromVisible && (
                        <PickerWheel
                            isVisible={isDatePickerFromVisible}
                            mode="date"
                            date={dateFrom}
                            onConfirm={handleConfirmDateFrom}
                            onCancel={hidePickers}
                            accessibilityLabel="Date from picker"
                        />
                    )}
                    {isTimePickerFromVisible && (
                        <PickerWheel
                            isVisible={isTimePickerFromVisible}
                            mode="time"
                            date={dateFrom}
                            onConfirm={handleConfirmTimeFrom}
                            onCancel={hidePickers}
                            accessibilityLabel="Time from picker"
                        />
                    )}
                    {isDatePickerToVisible && (
                        <PickerWheel
                            isVisible={isDatePickerToVisible}
                            mode="date"
                            date={dateTo}
                            onConfirm={handleConfirmDateTo}
                            onCancel={hidePickers}
                            accessibilityLabel="Date to picker"
                        />
                    )}
                    {isTimePickerToVisible && (
                        <PickerWheel
                            isVisible={isTimePickerToVisible}
                            mode="time"
                            date={dateTo}
                            onConfirm={handleConfirmTimeTo}
                            onCancel={hidePickers}
                            accessibilityLabel="Time to picker"
                        />
                    )}
                </View>

                {/* Map URL (Optional) */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Map URL (Optional)</Text>
                    <TextInput
                        style={styles.textInput}
                        value={mapUrl}
                        onChangeText={setMapUrl}
                        placeholder="Place here"
                        accessibilityLabel="Map URL input"
                    />
                </View>

                {/* Hide from the Circles (Optional) */}
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Hide from the Circles (Optional)</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.circleAvatarsContainer}>
                        {circleAvatars.map((item) => (
                            <View key={item.id} style={styles.circleAvatarWrapper}>
                                <Avatar source={require('../../../assets/images/Dummy2.jpg')} size={50} />
                                <Text style={styles.circleAvatarText}>
                                    {item.type}
                                </Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                <Button
                    title="Post JAMM"
                    onPress={handlePostJamm}
                    style={styles.postButton}
                    textStyle={styles.postButtonText}
                    accessibilityLabel="Post Jamm button"
                />
            </ScrollView>
        </View>
    );
};

export default CreateJammModal;
