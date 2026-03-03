import React, { useState } from 'react';
import { Box, SafeAreaView, Container } from '../ui/Box';
import { Heading, Text, SubHeading } from '../ui/Typography';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useStore } from '../store/useStore';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import tw from '../utils/tailwind';
import { User, Mail, Phone, MapPin, Camera, LogOut } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const ProfileScreen = () => {
    const { user, setUser } = useStore();
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '9876543210',
        address: 'Coaching Center, New Delhi',
    });

    const handleUpdate = () => {
        if (user) {
            setUser({ ...user, name: formData.name });
            setIsEditing(false);
        }
    };

    const handleLogout = () => {
        setUser(null);
        router.replace('/login');
    };

    return (
        <SafeAreaView className="bg-gray-50">
            <ScrollView showsVerticalScrollIndicator={false}>
                <Container className="pt-6 pb-24">
                    <Heading className="mb-8">Profile Settings</Heading>

                    <Box className="items-center mb-8">
                        <Box className="relative">
                            <Box className="w-28 h-28 bg-blue-100 rounded-full items-center justify-center border-4 border-white shadow-sm">
                                <Text className="text-4xl font-bold text-blue-600">{user?.name?.charAt(0)}</Text>
                            </Box>
                            <TouchableOpacity
                                style={tw`absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full border-2 border-white`}
                            >
                                {/* @ts-ignore */}
                                <Camera size={16} color="white" />
                            </TouchableOpacity>
                        </Box>
                        <Heading className="mt-4 text-xl">{user?.name}</Heading>
                        <Text className="text-gray-500 text-sm">Head Coach & Admin</Text>
                    </Box>

                    <Box className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
                        <SubHeading className="mb-6">Personal Information</SubHeading>

                        <Box className="mb-5">
                            <Text className="text-gray-400 text-xs font-bold mb-2 uppercase">Full Name</Text>
                            {isEditing ? (
                                <Input
                                    value={formData.name}
                                    onChangeText={(val) => setFormData({ ...formData, name: val })}
                                    containerClassName="mb-0"
                                />
                            ) : (
                                <Box className="flex-row items-center">
                                    {/* @ts-ignore */}
                                    <User size={18} color="#9ca3af" className="mr-3" />
                                    <Text className="text-gray-900 font-medium">{formData.name}</Text>
                                </Box>
                            )}
                        </Box>

                        <Box className="mb-5">
                            <Text className="text-gray-400 text-xs font-bold mb-2 uppercase">Email Address</Text>
                            {isEditing ? (
                                <Input
                                    value={formData.email}
                                    onChangeText={(val) => setFormData({ ...formData, email: val })}
                                    containerClassName="mb-0"
                                />
                            ) : (
                                <Box className="flex-row items-center">
                                    {/* @ts-ignore */}
                                    <Mail size={18} color="#9ca3af" className="mr-3" />
                                    <Text className="text-gray-900 font-medium">{formData.email}</Text>
                                </Box>
                            )}
                        </Box>

                        <Box className="mb-5">
                            <Text className="text-gray-400 text-xs font-bold mb-2 uppercase">Phone Number</Text>
                            {isEditing ? (
                                <Input
                                    value={formData.phone}
                                    onChangeText={(val) => setFormData({ ...formData, phone: val })}
                                    containerClassName="mb-0"
                                />
                            ) : (
                                <Box className="flex-row items-center">
                                    {/* @ts-ignore */}
                                    <Phone size={18} color="#9ca3af" className="mr-3" />
                                    <Text className="text-gray-900 font-medium">{formData.phone}</Text>
                                </Box>
                            )}
                        </Box>

                        <Box>
                            <Text className="text-gray-400 text-xs font-bold mb-2 uppercase">Address</Text>
                            {isEditing ? (
                                <Input
                                    value={formData.address}
                                    onChangeText={(val) => setFormData({ ...formData, address: val })}
                                    containerClassName="mb-0"
                                />
                            ) : (
                                <Box className="flex-row items-center">
                                    {/* @ts-ignore */}
                                    <MapPin size={18} color="#9ca3af" className="mr-3" />
                                    <Text className="text-gray-900 font-medium">{formData.address}</Text>
                                </Box>
                            )}
                        </Box>
                    </Box>

                    <Box className="flex-row gap-4 mb-6">
                        <Button
                            label={isEditing ? "Save Changes" : "Edit Profile"}
                            className="flex-1"
                            onPress={isEditing ? handleUpdate : () => setIsEditing(true)}
                        />
                        {isEditing && (
                            <Button
                                label="Cancel"
                                variant="outline"
                                className="flex-1"
                                onPress={() => setIsEditing(false)}
                            />
                        )}
                    </Box>

                    <Button
                        label="Logout"
                        variant="ghost"
                        className="border border-red-100 bg-red-50"
                        labelClassName="text-red-500"
                        onPress={handleLogout}
                    />
                </Container>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ProfileScreen;
