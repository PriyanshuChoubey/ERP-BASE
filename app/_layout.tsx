import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useStore } from '../src/store/useStore';
import { useRouter, useSegments } from 'expo-router';

export default function RootLayout() {
    const user = useStore((state) => state.user);
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        const inAuthGroup = segments[0] === '(auth)';

        if (!user && !inAuthGroup) {
            // Redirect to login if not authenticated
            router.replace('/login');
        } else if (user && inAuthGroup) {
            // Redirect to home if authenticated
            router.replace('/(tabs)');
        }
    }, [user, segments]);

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="add-student" options={{ presentation: 'modal' }} />
        </Stack>
    );
}
