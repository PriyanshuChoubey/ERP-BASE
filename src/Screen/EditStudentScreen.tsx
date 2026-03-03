import React, { useState, useEffect } from 'react';
import { Box, SafeAreaView, Container } from '../ui/Box';
import { Heading, Text } from '../ui/Typography';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useStore } from '../store/useStore';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert, View } from 'react-native';
import tw from '../utils/tailwind';
import { ChevronLeft } from 'lucide-react-native';

const EditStudentScreen = () => {
    const { id } = useLocalSearchParams();
    const { students, updateStudent } = useStore();
    const router = useRouter();

    const student = students.find(s => s.id === id);

    const [formData, setFormData] = useState({
        name: student?.name || '',
        phone: student?.phone || '',
        fatherName: student?.fatherName || '',
        feeDate: student?.feeDate?.toString() || '',
        feeAmount: student?.feeAmount?.toString() || '',
        email: student?.email || '',
        address: student?.address || '',
        parentsNumber: student?.parentsNumber || '',
        course: student?.course || '',
    });

    useEffect(() => {
        if (!student) {
            Alert.alert("Error", "Student not found");
            router.back();
        }
    }, [student]);

    const handleSave = () => {
        const { name, phone, fatherName, feeDate, feeAmount } = formData;

        if (!name || !phone || !fatherName || !feeDate || !feeAmount) {
            Alert.alert("Required Fields", "Please fill name, whatsapp number, father's name, fee date, and fee amount.");
            return;
        }

        const feeDay = parseInt(feeDate);
        if (isNaN(feeDay) || feeDay < 1 || feeDay > 31) {
            Alert.alert("Invalid Date", "Fee date must be between 1 and 31.");
            return;
        }

        updateStudent(id as string, {
            name: formData.name,
            phone: formData.phone,
            fatherName: formData.fatherName,
            feeDate: feeDay,
            feeAmount: parseFloat(formData.feeAmount),
            email: formData.email || undefined,
            address: formData.address || undefined,
            parentsNumber: formData.parentsNumber || undefined,
            course: formData.course || undefined,
        });

        router.back();
    };

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <SafeAreaView className="bg-white flex-1">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={tw`flex-1`}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={tw`flex-grow`}
                    style={tw`flex-1`}
                >
                    <View style={tw`w-full max-w-2xl mx-auto flex-1`}>
                        <Container className="pt-6 pb-12">
                            <Box className="flex-row items-center mb-8">
                                <TouchableOpacity
                                    onPress={() => router.back()}
                                    style={tw`w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-4`}
                                >
                                    {/* @ts-ignore */}
                                    <ChevronLeft size={24} color="#1f2937" />
                                </TouchableOpacity>
                                <Heading>Edit Student</Heading>
                            </Box>

                            <Text className="text-gray-400 text-xs font-bold mb-4 uppercase">Mandatory Details</Text>

                            <Input
                                label="Student Name *"
                                placeholder="e.g. Rahul Kumar"
                                value={formData.name}
                                onChangeText={(val) => updateField('name', val)}
                            />
                            <Input
                                label="Whatsapp Number *"
                                placeholder="+91 XXXXX XXXXX"
                                value={formData.phone}
                                onChangeText={(val) => updateField('phone', val)}
                                keyboardType="phone-pad"
                            />
                            <Input
                                label="Father's Name *"
                                placeholder="e.g. Mr. Sanjay Kumar"
                                value={formData.fatherName}
                                onChangeText={(val) => updateField('fatherName', val)}
                            />

                            <Box className="flex-row justify-between">
                                <Box className="w-[48%]">
                                    <Input
                                        label="Fee Date (1-31) *"
                                        placeholder="e.g. 5"
                                        value={formData.feeDate}
                                        onChangeText={(val) => updateField('feeDate', val)}
                                        keyboardType="numeric"
                                    />
                                </Box>
                                <Box className="w-[48%]">
                                    <Input
                                        label="Fee Amount (₹) *"
                                        placeholder="e.g. 1500"
                                        value={formData.feeAmount}
                                        onChangeText={(val) => updateField('feeAmount', val)}
                                        keyboardType="numeric"
                                    />
                                </Box>
                            </Box>

                            <Box className="h-px bg-gray-100 my-6" />
                            <Text className="text-gray-400 text-xs font-bold mb-4 uppercase">Optional Details</Text>

                            <Input
                                label="Email Address"
                                placeholder="rahul@example.com"
                                value={formData.email}
                                onChangeText={(val) => updateField('email', val)}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                            <Input
                                label="Course / Class"
                                placeholder="e.g. Mathematics 10th"
                                value={formData.course}
                                onChangeText={(val) => updateField('course', val)}
                            />
                            <Input
                                label="Parents Contact Number"
                                placeholder="Alternate number"
                                value={formData.parentsNumber}
                                onChangeText={(val) => updateField('parentsNumber', val)}
                                keyboardType="phone-pad"
                            />
                            <Input
                                label="Residential Address"
                                placeholder="Full address"
                                value={formData.address}
                                onChangeText={(val) => updateField('address', val)}
                                multiline
                                numberOfLines={3}
                            />

                            <Button
                                label="Save Changes"
                                onPress={handleSave}
                                className="h-14 rounded-2xl mb-10"
                            />
                        </Container>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default EditStudentScreen;
