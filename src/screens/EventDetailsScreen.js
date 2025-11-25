import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, Linking, Share } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MapView, { Marker } from 'react-native-maps';
import { theme } from '../utils/theme';
import { getEventDetails } from '../services/api';
import { STORAGE_KEYS } from '../utils/constants';
import { useLanguage } from '../context/LanguageContext';

const EventDetailsScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const { eventId, eventName } = route.params;
    const { t } = useLanguage();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const fetchDetails = async () => {
            const data = await getEventDetails(eventId);
            console.log(data);
            setEvent(data);
            setLoading(false);
            checkFavoriteStatus();
        };
        fetchDetails();
    }, [eventId]);

    const checkFavoriteStatus = async () => {
        try {
            const favorites = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
            if (favorites) {
                const parsedFavorites = JSON.parse(favorites);
                setIsFavorite(parsedFavorites.some(fav => fav.id === eventId));
            }
        } catch (error) {
            console.error('Error checking favorites:', error);
        }
    };

    const toggleFavorite = async () => {
        try {
            const favorites = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
            let parsedFavorites = favorites ? JSON.parse(favorites) : [];

            if (isFavorite) {
                parsedFavorites = parsedFavorites.filter(fav => fav.id !== eventId);
            } else {
                parsedFavorites.push({
                    id: event.id,
                    name: event.name,
                    dates: event.dates,
                    images: event.images,
                    _embedded: event._embedded,
                });
            }

            await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(parsedFavorites));
            setIsFavorite(!isFavorite);
        } catch (error) {
            console.error('Error toggling favorite:', error);
        }
    };

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Check out this event: ${event.name} - ${event.url}`,
            });
        } catch (error) {
            console.error('Error sharing event:', error);
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Loading event details...</Text>
            </View>
        );
    }

    if (!event) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.errorText}>Event not found.</Text>
            </View>
        );
    }

    const image = event.images && event.images.length > 0
        ? { uri: event.images.find(img => img.ratio === '16_9')?.url || event.images.find(img => img.ratio === '3_2')?.url || event.images[0].url }
        : { uri: 'https://via.placeholder.com/300x200?text=No+Image' };

    const venue = event._embedded?.venues?.[0];
    const latitude = venue?.location?.latitude ? parseFloat(venue.location.latitude) : null;
    const longitude = venue?.location?.longitude ? parseFloat(venue.location.longitude) : null;

    return (
        <ScrollView style={styles.container}>
            {image && <Image source={image} style={styles.image} resizeMode="cover" />}

            <View style={styles.content}>
                <Text style={styles.title}>{event.name}</Text>

                <View style={styles.actions}>
                    <TouchableOpacity style={[styles.actionButton, isFavorite && styles.favoriteActive]} onPress={toggleFavorite}>
                        <Text style={styles.actionText}>{isFavorite ? `❤️ ${t.saved}` : `🤍 ${t.save}`}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                        <Text style={styles.actionText}>🔗 {t.share}</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>{t.date}</Text>
                    <Text style={styles.text}>{event.dates?.start?.localDate} {event.dates?.start?.localTime}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>{t.venue}</Text>
                    <Text style={styles.text}>{venue?.name}</Text>
                    <Text style={styles.subText}>
                        {venue?.city?.name}, {venue?.country?.name}
                    </Text>
                </View>

                {latitude && longitude && (
                    <View style={styles.mapContainer}>
                        <MapView
                            style={styles.map}
                            initialRegion={{
                                latitude: latitude,
                                longitude: longitude,
                                latitudeDelta: 0.01,
                                longitudeDelta: 0.01,
                            }}
                        >
                            <Marker
                                coordinate={{ latitude: latitude, longitude: longitude }}
                                title={venue?.name}
                                description={event.name}
                            />
                        </MapView>
                    </View>
                )}

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>{t.description}</Text>
                    <Text style={styles.text}>{event.info || event.pleaseNote || 'No description available.'}</Text>
                </View>

                <TouchableOpacity style={styles.ticketButton} onPress={() => Linking.openURL(event.url)}>
                    <Text style={styles.ticketButtonText}>{t.getTickets}</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
    },
    loadingText: {
        color: theme.colors.text,
    },
    errorText: {
        color: theme.colors.error,
    },
    image: {
        width: '100%',
        height: 250,
    },
    content: {
        padding: theme.spacing.l,
    },
    title: {
        ...theme.typography.h1,
        fontSize: 24,
        marginBottom: theme.spacing.m,
        textAlign: 'left',
    },
    actions: {
        flexDirection: 'row',
        marginBottom: theme.spacing.l,
    },
    actionButton: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.s,
        borderRadius: theme.borderRadius.m,
        marginRight: theme.spacing.m,
        minWidth: 80,
        alignItems: 'center',
    },
    favoriteActive: {
        backgroundColor: 'rgba(255, 99, 71, 0.2)',
    },
    actionText: {
        color: theme.colors.text,
        fontWeight: 'bold',
    },
    section: {
        marginBottom: theme.spacing.l,
    },
    sectionTitle: {
        ...theme.typography.h2,
        fontSize: 18,
        marginBottom: theme.spacing.s,
        color: theme.colors.secondary,
        textAlign: 'left',
    },
    text: {
        ...theme.typography.body,
        lineHeight: 24,
        textAlign: 'left',
    },
    subText: {
        ...theme.typography.caption,
        marginTop: theme.spacing.xs,
        textAlign: 'left',
    },
    mapContainer: {
        height: 200,
        borderRadius: theme.borderRadius.m,
        overflow: 'hidden',
        marginBottom: theme.spacing.l,
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    ticketButton: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        alignItems: 'center',
        marginTop: theme.spacing.m,
        marginBottom: theme.spacing.xl,
    },
    ticketButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default EventDetailsScreen;
