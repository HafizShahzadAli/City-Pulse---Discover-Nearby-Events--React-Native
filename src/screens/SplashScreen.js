import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../utils/theme';
import { useAuth } from '../context/AuthContext';

const SplashScreen = () => {
    const navigation = useNavigation();
    const { user, loading } = useAuth();

    useEffect(() => {
        if (!loading) {
            setTimeout(() => {
                if (user) {
                    navigation.replace('Main');
                } else {
                    navigation.replace('Login');
                }
            }, 2000);
        }
    }, [user, loading, navigation]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>CityPulse</Text>
            <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
    },
    title: {
        ...theme.typography.h1,
        marginBottom: theme.spacing.l,
    },
});

export default SplashScreen;
