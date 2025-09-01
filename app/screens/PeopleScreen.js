import React, { useState, useCallback } from 'react';
import { View, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import Chip from '../components/Chip';
import PeopleCard from '../components/PeopleCard';
import Button from '../components/Button';
import { people } from '../data/people';
import { FlashList } from '@shopify/flash-list';
import { styles } from './PeopleScreenStyles';

const MemoizedPeopleCard = React.memo(PeopleCard);

const filterChips = [
    { id: '1', title: 'Interests 6' },
    { id: '2', title: 'Age 18-32', active: true },
    { id: '3', title: 'Gender W' },
    { id: '4', title: 'Under 15 km', active: true },
    { id: '5', title: 'New Faces' },
    { id: '6', title: 'Professionals' },
];

const PeopleScreen = () => {
    const navigation = useNavigation();
    const [activeChips, setActiveChips] = useState(['2', '4']);

    const handleChipPress = useCallback((id) => {
        setActiveChips((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    }, []);

    const renderPeopleCard = useCallback(({ item }) => <MemoizedPeopleCard person={item} accessibilityLabel={`Profile of ${item.name}`} />, []);

    const handlePostJamm = useCallback(() => {
        navigation.navigate('CreateJammModal');
    }, [navigation]);

    const ListComponent = FlashList || FlatList;

    return (
        <View style={styles.container}>
            <Header title="People" />
            <ListComponent
                style={styles.list}
                data={people}
                renderItem={renderPeopleCard}
                keyExtractor={(item) => item.id}
                estimatedItemSize={620}
                ListHeaderComponent={
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.chipScrollContent}
                    >
                        {filterChips.map((chip) => (
                            <Chip
                                key={chip.id}
                                title={chip.title}
                                isActive={activeChips.includes(chip.id)}
                                onPress={() => handleChipPress(chip.id)}
                                style={styles.chip}
                                accessibilityLabel={`Filter by ${chip.title}`}
                            />
                        ))}
                    </ScrollView>
                }
                contentContainerStyle={styles.peopleList}
                removeClippedSubviews
            />
            <View style={styles.fabWrapper}>
                <Button title="Post a JAMM" onPress={handlePostJamm} style={styles.fab} accessibilityLabel="Post a new Jamm" />
            </View>
        </View>
    );
};

export default PeopleScreen;
