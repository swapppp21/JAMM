import React, { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import Chip from '../components/Chip';
import JamCard from '../components/JamCard';
import Button from '../components/Button';
import { jammsSeed } from '../data/jammsSeed';
import { useJammsStore } from '../hooks/useJammsStore';
import { FlashList } from '@shopify/flash-list';
import { styles } from './JammsScreenStyles';

const MemoizedJamCard = React.memo(JamCard);

const filterChips = [
    { id: '1', title: 'Upcoming' },
    { id: '2', title: 'My Jamms', active: true },
    { id: '3', title: 'This week' },
    { id: '4', title: 'This month' },
];

const JammsScreen = () => {
    const navigation = useNavigation();
    const { state } = useJammsStore();
    const [allJamms, setAllJamms] = useState([]);
    const [activeChips, setActiveChips] = useState(['2']);

    useEffect(() => {
        setAllJamms([...state.jamms, ...jammsSeed]);
    }, [state.jamms]);

    const handleChipPress = useCallback((id) => {
        setActiveChips((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    }, []);

    const renderJamCard = useCallback(({ item }) => (
        <MemoizedJamCard jam={item} onPressRequest={() => console.log('Request to JAMM', item.id)} accessibilityLabel={`Jam: ${item.title}`} />
    ), []);

    const handlePostJamm = useCallback(() => {
        navigation.navigate('CreateJammModal');
    }, [navigation]);

    const ListComponent = FlashList || FlatList;

    return (
        <View style={styles.container}>
            <Header title="Jamms" />
            <ListComponent
                data={allJamms}
                renderItem={renderJamCard}
                keyExtractor={(item) => item.id}
                estimatedItemSize={388}
                ListHeaderComponent={
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipScrollContent}>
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
                contentContainerStyle={styles.jamList}
            />
            <View style={styles.fabWrapper}>
                <Button title="Post a JAMM" onPress={handlePostJamm} style={styles.fab} accessibilityLabel="Post a new Jamm" />
            </View>
        </View>
    );
};

export default JammsScreen;
