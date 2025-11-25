import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from '../utils/theme';
import { STORAGE_KEYS } from '../utils/constants';
import EventCard from '../components/EventCard';
import { useLanguage } from '../context/LanguageContext';

const FavoritesScreen = () => {
    const navigation = useNavigation();
    const { t } = useLanguage();
    const [favorites, setFavorites] = useState([]);

    const loadFavorites = async () => {
        try {
            const storedFavorites = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
            if (storedFavorites) {
                setFavorites(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error('Error loading favorites:', error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadFavorites();
        }, [])
    );

    const renderItem = ({ item }) => (
        <EventCard
            event={item}
            onPress={() => navigation.navigate('EventDetails', { eventId: item.id, eventName: item.name })}
        />
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{t.yourFavorites}</Text>
            <FlatList
                data={favorites}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>{t.noFavorites}</Text>
                        <Text style={styles.emptySubText}>{t.startExploring}</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingTop: theme.spacing.l,
    },
    header: {
        ...theme.typography.h1,
        fontSize: 28,
        paddingHorizontal: theme.spacing.l,
        marginBottom: theme.spacing.m,
        textAlign: 'left',
    },
    list: {
        padding: theme.spacing.l,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        ...theme.typography.h2,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.s,
    },
    emptySubText: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
    },
});

export default FavoritesScreen;
