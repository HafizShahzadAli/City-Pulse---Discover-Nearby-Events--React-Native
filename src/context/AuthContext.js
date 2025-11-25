import React, { createContext, useState, useContext, useEffect } from 'react';
import auth from '@react-native-firebase/auth';
import ReactNativeBiometrics from 'react-native-biometrics';
import * as Keychain from 'react-native-keychain';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/constants';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [initializing, setInitializing] = useState(true);
    const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
    const [biometryType, setBiometryType] = useState(null);

    const rnBiometrics = new ReactNativeBiometrics();

    // Handle user state changes
    function onAuthStateChanged(user) {
        setUser(user);
        if (initializing) setInitializing(false);
    }

    useEffect(() => {
        const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
        return subscriber; // unsubscribe on unmount
    }, []);

    useEffect(() => {
        checkBiometrics();
        loadBiometricPreference();
    }, []);

    const checkBiometrics = async () => {
        try {
            const { available, biometryType } = await rnBiometrics.isSensorAvailable();
            if (available && biometryType) {
                setBiometryType(biometryType);
            }
        } catch (error) {
            console.log('Biometrics not available', error);
        }
    };

    const loadBiometricPreference = async () => {
        try {
            const enabled = await AsyncStorage.getItem(STORAGE_KEYS.BIOMETRIC_ENABLED);
            setIsBiometricEnabled(enabled === 'true');
        } catch (error) {
            console.log('Error loading biometric preference', error);
        }
    };

    const loginWithBiometric = async () => {
        try {
            const { available } = await rnBiometrics.isSensorAvailable();
            if (!available) throw new Error('Biometrics not available');

            const { success } = await rnBiometrics.simplePrompt({ promptMessage: 'Confirm fingerprint' });
            if (success) {
                const credentials = await Keychain.getGenericPassword();
                if (credentials) {
                    return credentials;
                } else {
                    throw new Error('No credentials stored');
                }
            } else {
                return null; // User cancelled
            }
        } catch (error) {
            throw error;
        }
    };

    const toggleBiometric = async (enabled) => {
        try {
            setIsBiometricEnabled(enabled);
            await AsyncStorage.setItem(STORAGE_KEYS.BIOMETRIC_ENABLED, enabled.toString());
        } catch (error) {
            console.log('Error toggling biometric', error);
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            initializing,
            isBiometricEnabled,
            biometryType,
            loginWithBiometric,
            toggleBiometric
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
