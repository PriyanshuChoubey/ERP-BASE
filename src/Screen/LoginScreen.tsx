import React, { useState } from 'react';
import { Box, SafeAreaView, Container } from '../ui/Box';
import { Heading, Text, SubHeading } from '../ui/Typography';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useStore } from '../store/useStore';
import { useRouter } from 'expo-router';
import { Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import tw from '../utils/tailwind';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const setUser = useStore((state) => state.setUser);
    const router = useRouter();

    const handleLogin = () => {
        setLoading(true);
        // Mock login logic
        setTimeout(() => {
            setUser({ name: 'Admin Coach', email: email || 'admin@coach.com' });
            setLoading(false);
            router.replace('/(tabs)');
        }, 1500);
    };

    return (
        <SafeAreaView className="bg-white">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={tw`flex-1`}
            >
                <ScrollView contentContainerStyle={tw`flex-grow justify-center px-6`}>
                    <Box className="items-center mb-10">
                        <Box className="w-20 h-20 bg-blue-100 rounded-3xl items-center justify-center mb-4">
                            <Box className="w-12 h-12 bg-blue-600 rounded-2xl" />
                        </Box>
                        <Heading className="text-3xl text-gray-900">Welcome Back</Heading>
                        <Text className="text-gray-500 mt-2">Manage your coaching effectively</Text>
                    </Box>

                    <Box className="bg-white rounded-3xl p-2">
                        <Input
                            label="Email Address"
                            placeholder="name@example.com"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        <Input
                            label="Password"
                            placeholder="••••••••"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />

                        <Button
                            label="Login"
                            onPress={handleLogin}
                            loading={loading}
                            className="mt-4 shadow-lg shadow-blue-200"
                        />

                        <Box className="flex-row justify-center mt-8">
                            <Text className="text-gray-500">Don't have an account? </Text>
                            <Text className="text-blue-600 font-bold">Sign Up</Text>
                        </Box>
                    </Box>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default LoginScreen;
