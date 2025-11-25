import * as Keychain from 'react-native-keychain';
import { Alert, Platform } from 'react-native';

const SERVICE_NAME = 'com.citypulse.auth';

export const BiometricService = {
    /**
     * Check if biometric hardware is supported
     */
    checkBiometricAvailability: async () => {
        try {
            const type = await Keychain.getSupportedBiometryType();
            return !!type;
        } catch (error) {
            console.error('Biometric availability check failed', error);
            return false;
        }
    },

    /**
     * Save credentials securely with biometric access control
     */
    saveBiometricCredentials: async (username, password) => {
        try {
            // Configure access control options
            const options = {
                accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
                accessible: Keychain.ACCESSIBLE.WHEN_PASSCODE_SET_THIS_DEVICE_ONLY,
                authenticationType: Keychain.AUTHENTICATION_TYPE.BIOMETRICS,
                service: SERVICE_NAME,
            };

            await Keychain.setGenericPassword(username, password, options);
            return true;
        } catch (error) {
            console.error('Failed to save biometric credentials', error);
            throw error;
        }
    },

    /**
     * Retrieve credentials using biometric prompt
     */
    getBiometricCredentials: async (promptTitle = 'Login with Biometrics') => {
        try {
            const options = {
                authenticationPrompt: {
                    title: promptTitle,
                },
                service: SERVICE_NAME,
            };

            const credentials = await Keychain.getGenericPassword(options);

            if (credentials) {
                return {
                    username: credentials.username,
                    password: credentials.password,
                };
            }
            return null;
        } catch (error) {
            console.error('Failed to retrieve biometric credentials', error);
            // Don't throw if user cancelled, just return null
            return null;
        }
    },

    /**
     * Disable biometric login by removing credentials
     */
    disableBiometric: async () => {
        try {
            await Keychain.resetGenericPassword({ service: SERVICE_NAME });
            return true;
        } catch (error) {
            console.error('Failed to disable biometric', error);
            return false;
        }
    },

    /**
     * Check if biometric login is enabled (credentials exist)
     */
    isBiometricEnabled: async () => {
        try {
            // We try to get the password without authentication just to see if it exists
            // Note: This might not be possible with all access controls, 
            // so we might need to rely on a separate AsyncStorage flag if this fails.
            // However, for now, let's assume if we can't get it, it's not enabled.
            // A better approach for "checking" without prompting is often just to rely on 
            // a local flag in AsyncStorage that says "biometricEnabled: true" 
            // and then call getGenericPassword when needed.
            // But let's try to see if we can check existence.

            // Actually, standard practice is to store a flag in AsyncStorage 
            // because checking Keychain usually requires auth or might return false negatives.
            // We will implement that in the ProfileScreen logic.
            return false;
        } catch (error) {
            return false;
        }
    }
};
