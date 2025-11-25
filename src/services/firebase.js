import { initializeApp } from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

// Firebase is automatically initialized with google-services.json
// No manual initialization needed for React Native Firebase v6+ usually, 
// but if we need specific config we can do it here.

export const signIn = async (email, password) => {
    try {
        const userCredential = await auth().signInWithEmailAndPassword(email, password);
        return userCredential.user;
    } catch (error) {
        throw error;
    }
};

export const signUp = async (email, password, additionalData) => {
    try {
        const userCredential = await auth().createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        await firestore().collection('users').doc(user.uid).set({
            email: user.email,
            ...additionalData,
            createdAt: firestore.FieldValue.serverTimestamp(),
        });

        return user;
    } catch (error) {
        throw error;
    }
};

export const signOut = async () => {
    try {
        await auth().signOut();
    } catch (error) {
        throw error;
    }
};
