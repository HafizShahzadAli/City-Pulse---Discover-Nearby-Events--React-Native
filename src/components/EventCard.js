import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../utils/theme';

const EventCard = ({ event, onPress }) => {
    const image = event.images && event.images.length > 0
        ? { uri: event.images.find(img => img.ratio === '16_9')?.url || event.images.find(img => img.ratio === '3_2')?.url || event.images[0].url }
        : { uri: 'https://via.placeholder.com/300x200?text=No+Image' };

    const date = event.dates?.start?.localDate;
    const venue = event._embedded?.venues?.[0]?.name;

    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            {image && <Image source={image} style={styles.image} resizeMode="cover" />}
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={2}>{event.name}</Text>
                <View style={styles.details}>
                    {date && <Text style={styles.date}>{date}</Text>}
                    {venue && <Text style={styles.venue} numberOfLines={1}>📍 {venue}</Text>}
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.l,
        marginBottom: theme.spacing.m,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    image: {
        width: '100%',
        height: 150,
    },
    content: {
        padding: theme.spacing.m,
    },
    title: {
        ...theme.typography.h2,
        fontSize: 18,
        marginBottom: theme.spacing.s,
    },
    details: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    date: {
        ...theme.typography.caption,
        color: theme.colors.secondary,
    },
    venue: {
        ...theme.typography.caption,
        maxWidth: '60%',
    },
});

export default EventCard;
