import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { theme } from '../utils/theme';
import { signIn } from '../services/firebase';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const LoginScreen = () => {
    const navigation = useNavigation();
    const { t } = useLanguage();
    const { loginWithBiometric, isBiometricEnabled, biometryType } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            await signIn(email, password);
        } catch (error) {
            Alert.alert('Login Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleBiometricLogin = async () => {
        if (!isBiometricEnabled) {
            Alert.alert('Error', t.biometricDisabled);
            return;
        }

        try {
            const credentials = await loginWithBiometric();
            if (credentials && credentials.username && credentials.password) {
                setLoading(true);
                setEmail(credentials.username);
                setPassword(credentials.password);

                try {
                    await signIn(credentials.username, credentials.password);
                } catch (error) {
                    Alert.alert('Login Failed', error.message);
                } finally {
                    setLoading(false);
                }
            } else {
                // If no credentials returned (cancelled or failed), do nothing or show error if needed
            }
        } catch (error) {
            console.log('Biometric error:', error);
            Alert.alert('Error', t.biometricError);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{t.welcome}</Text>

            <TextInput
                style={styles.input}
                placeholder={t.email}
                placeholderTextColor={theme.colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />

            <TextInput
                style={styles.input}
                placeholder={t.password}
                placeholderTextColor={theme.colors.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleLogin}
                disabled={loading}
            >
                <Text style={styles.buttonText}>{loading ? t.loggingIn : t.login}</Text>
            </TouchableOpacity>

            { (
                <TouchableOpacity
                    style={styles.biometricButton}
                    onPress={handleBiometricLogin}
                    disabled={loading}
                >
                    <Icon name="fingerprint" size={30} color={theme.colors.primary} />
                    <Text style={styles.biometricText}>{t.biometricLogin}</Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.link}>{t.dontHaveAccount}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.spacing.l,
        justifyContent: 'center',
        backgroundColor: theme.colors.background,
    },
    title: {
        ...theme.typography.h1,
        marginBottom: theme.spacing.xl,
        textAlign: 'center',
    },
    input: {
        backgroundColor: theme.colors.surface,
        color: theme.colors.text,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: theme.spacing.m,
        borderWidth: 1,
        borderColor: theme.colors.border,
        textAlign: 'left', // Ensure text aligns correctly based on RTL
    },
    button: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        alignItems: 'center',
        marginTop: theme.spacing.m,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    biometricButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: theme.spacing.l,
        padding: theme.spacing.s,
    },
    biometricText: {
        color: theme.colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: theme.spacing.s,
    },
    link: {
        color: theme.colors.secondary,
        textAlign: 'center',
        marginTop: theme.spacing.l,
    },
});

export default LoginScreen;
