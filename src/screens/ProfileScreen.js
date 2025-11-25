import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Switch, TextInput, Modal } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { signOut } from '../services/firebase';
import { theme } from '../utils/theme';

const ProfileScreen = () => {
    const { user, isBiometricEnabled, enableBiometric, disableBiometric, biometryType } = useAuth();
    const { t, language, changeLanguage } = useLanguage();
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [password, setPassword] = useState('');

    const handleSignOut = async () => {
        try {
            await signOut();
        } catch (error) {
            Alert.alert('Error', 'Failed to sign out');
        }
    };

    const toggleLanguage = () => {
        const newLang = language === 'en' ? 'ar' : 'en';
        changeLanguage(newLang);
    };

    const handleBiometricToggle = async (value) => {
        if (value) {
            // Enabling: Need password to save it securely
            setShowPasswordModal(true);
        } else {
            // Disabling
            const success = await disableBiometric();
            if (success) {
                Alert.alert(t.biometricDisabled);
            }
        }
    };

    const confirmEnableBiometric = async () => {
        if (!password) {
            Alert.alert('Error', 'Please enter password');
            return;
        }

        try {
            // Pass email and password to context to save securely
            const success = await enableBiometric(user.email, password);
            if (success) {
                Alert.alert(t.biometricSuccess);
                setShowPasswordModal(false);
                setPassword('');
            } else {
                Alert.alert('Error', t.biometricError);
            }
        } catch (error) {
            Alert.alert('Error', t.biometricError);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{t.profile}</Text>
            </View>

            <View style={styles.profileInfo}>
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatarText}>{user?.email?.charAt(0).toUpperCase()}</Text>
                </View>
                <Text style={styles.email}>{user?.email}</Text>
                <Text style={styles.uid}>ID: {user?.uid}</Text>
            </View>

            <View style={styles.menu}>
                <TouchableOpacity style={styles.menuItem} onPress={toggleLanguage}>
                    <Text style={styles.menuText}>
                        {t.changeLanguage} ({language === 'en' ? 'English' : 'العربية'})
                    </Text>
                </TouchableOpacity>

                {biometryType && (
                    <View style={styles.menuItemRow}>
                        <Text style={styles.menuText}>{t.enableBiometric}</Text>
                        <Switch
                            value={isBiometricEnabled}
                            onValueChange={handleBiometricToggle}
                            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                        />
                    </View>
                )}
            </View>

            <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
                <Text style={styles.signOutText}>{t.logout}</Text>
            </TouchableOpacity>

            <Modal
                visible={showPasswordModal}
                transparent={true}
                animationType="slide"
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{t.confirmPassword}</Text>
                        <Text style={styles.modalSubtitle}>{t.enterPasswordToEnable}</Text>

                        <TextInput
                            style={styles.input}
                            placeholder={t.password}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => {
                                    setShowPasswordModal(false);
                                    setPassword('');
                                }}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.modalButton, styles.confirmButton]}
                                onPress={confirmEnableBiometric}
                            >
                                <Text style={styles.confirmButtonText}>Confirm</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.l,
    },
    header: {
        marginBottom: theme.spacing.xl,
    },
    title: {
        ...theme.typography.h1,
        textAlign: 'left',
    },
    profileInfo: {
        alignItems: 'center',
        marginBottom: theme.spacing.xxl,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
        borderWidth: 2,
        borderColor: theme.colors.primary,
    },
    avatarText: {
        fontSize: 40,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    email: {
        ...theme.typography.h2,
        fontSize: 20,
        marginBottom: theme.spacing.xs,
    },
    uid: {
        ...theme.typography.caption,
    },
    menu: {
        marginBottom: theme.spacing.xxl,
    },
    menuItem: {
        paddingVertical: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    menuItemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    menuText: {
        ...theme.typography.body,
        fontSize: 18,
        textAlign: 'left',
    },
    signOutButton: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.error,
    },
    signOutText: {
        color: theme.colors.error,
        fontSize: 16,
        fontWeight: 'bold',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: theme.spacing.l,
    },
    modalContent: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.l,
        borderRadius: theme.borderRadius.m,
    },
    modalTitle: {
        ...theme.typography.h2,
        marginBottom: theme.spacing.s,
        textAlign: 'center',
    },
    modalSubtitle: {
        ...theme.typography.body,
        marginBottom: theme.spacing.m,
        textAlign: 'center',
        color: theme.colors.textSecondary,
    },
    input: {
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.s,
        padding: theme.spacing.m,
        marginBottom: theme.spacing.l,
        color: theme.colors.text,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    modalButton: {
        flex: 1,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.s,
        alignItems: 'center',
        marginHorizontal: theme.spacing.xs,
    },
    cancelButton: {
        backgroundColor: theme.colors.background,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    confirmButton: {
        backgroundColor: theme.colors.primary,
    },
    cancelButtonText: {
        color: theme.colors.text,
        fontWeight: 'bold',
    },
    confirmButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
});

export default ProfileScreen;
