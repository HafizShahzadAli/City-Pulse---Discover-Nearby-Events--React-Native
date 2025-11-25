import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../utils/theme';
import { getEvents } from '../services/api';
import EventCard from '../components/EventCard';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const HomeScreen = () => {
    const navigation = useNavigation();
    const { user } = useAuth();
    const { t } = useLanguage();
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [keyword, setKeyword] = useState('');
    const [city, setCity] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    const fetchEvents = async () => {
        setLoading(true);
        const data = await getEvents(keyword, city);
        console.log(data)
        setEvents(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchEvents();
        setRefreshing(false);
    };

    const renderItem = ({ item }) => (
        <EventCard
            event={item}
            onPress={() => navigation.navigate('EventDetails', { eventId: item.id, eventName: item.name })}
        />
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.greeting}>{t.hello}, {user?.displayName || 'Explorer'} 👋</Text>
                <Text style={styles.subtitle}>{t.findEvents}</Text>
            </View>

            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.input}
                    placeholder={t.search}
                    placeholderTextColor={theme.colors.textSecondary}
                    value={keyword}
                    onChangeText={setKeyword}
                    onSubmitEditing={fetchEvents}
                />
                <TextInput
                    style={[styles.input, styles.cityInput]}
                    placeholder={t.city}
                    placeholderTextColor={theme.colors.textSecondary}
                    value={city}
                    onChangeText={setCity}
                    onSubmitEditing={fetchEvents}
                />
            </View>

            {loading ? (
                <ActivityIndicator size="large" color={theme.colors.primary} style={styles.loader} />
            ) : (
                <FlatList
                    data={events}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />
                    }
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>{t.noEvents}</Text>
                    }
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        padding: theme.spacing.l,
        paddingBottom: theme.spacing.m,
    },
    greeting: {
        ...theme.typography.h1,
        fontSize: 28,
        textAlign: 'left',
    },
    subtitle: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        textAlign: 'left',
    },
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: theme.spacing.l,
        marginBottom: theme.spacing.m,
    },
    input: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        color: theme.colors.text,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginRight: theme.spacing.s,
        textAlign: 'left',
    },
    cityInput: {
        flex: 0.4,
        marginRight: 0,
    },
    list: {
        padding: theme.spacing.l,
        paddingTop: 0,
    },
    loader: {
        marginTop: theme.spacing.xl,
    },
    emptyText: {
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginTop: theme.spacing.xl,
    },
});

export default HomeScreen;
