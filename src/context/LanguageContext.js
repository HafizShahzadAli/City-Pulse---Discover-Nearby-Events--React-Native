import React, { createContext, useState, useContext, useEffect } from 'react';
import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNRestart from 'react-native-restart';
import { translations } from '../utils/translations';
import { STORAGE_KEYS } from '../utils/constants';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');
    const [t, setT] = useState(translations.en);

    useEffect(() => {
        loadLanguage();
    }, []);

    const loadLanguage = async () => {
        try {
            const storedLang = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
            if (storedLang) {
                setLanguage(storedLang);
                setT(translations[storedLang]);
                if (storedLang === 'ar' && !I18nManager.isRTL) {
                    I18nManager.forceRTL(true);
                    RNRestart.Restart();
                } else if (storedLang === 'en' && I18nManager.isRTL) {
                    I18nManager.forceRTL(false);
                    RNRestart.Restart();
                }
            }
        } catch (error) {
            console.error('Error loading language:', error);
        }
    };

    const changeLanguage = async (lang) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
            setLanguage(lang);
            setT(translations[lang]);

            const isRTL = lang === 'ar';
            if (I18nManager.isRTL !== isRTL) {
                I18nManager.forceRTL(isRTL);
                RNRestart.Restart();
            }
        } catch (error) {
            console.error('Error changing language:', error);
        }
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
