import React, { useMemo } from 'react';
import { Box, SafeAreaView, Container } from '../ui/Box';
import { Heading, Text, SubHeading } from '../ui/Typography';
import { useStore } from '../store/useStore';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, TouchableOpacity, Linking, Platform, View, Alert } from 'react-native';
import tw from '../utils/tailwind';
import {
    ChevronLeft,
    Phone,
    Mail,
    MapPin,
    User,
    Calendar,
    IndianRupee,
    MessageCircle,
    Edit
} from 'lucide-react-native';

const StudentDetailScreen = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const students = useStore((state) => state.students);
    const payments = useStore((state) => state.payments);

    const student = useMemo(() => students.find(s => s.id === id), [students, id]);

    const studentPayments = useMemo(() => {
        return payments
            .filter(p => p.studentId === id)
            .sort((a, b) => (b.year * 12 + b.month) - (a.year * 12 + a.month));
    }, [payments, id]);

    if (!student) {
        return (
            <SafeAreaView className="bg-white flex-1 items-center justify-center">
                <Text>Student not found</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text className="text-blue-600 mt-4">Go Back</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const openWhatsApp = () => {
        const url = `whatsapp://send?phone=${student.phone}`;
        Linking.canOpenURL(url).then(supported => {
            if (supported) {
                Linking.openURL(url);
            } else {
                Alert.alert("Error", "WhatsApp is not installed");
            }
        });
    };

    const callPhone = () => {
        Linking.openURL(`tel:${student.phone}`);
    };

    return (
        <SafeAreaView className="bg-gray-50 flex-1">
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={tw`flex-grow`}
                style={tw`flex-1`}
            >
                <View style={tw`w-full max-w-4xl mx-auto flex-1`}>
                    <Container className="pt-6 pb-4">
                        <Box className="flex-row items-center justify-between mb-6">
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={tw`w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm border border-gray-100`}
                            >
                                {/* @ts-ignore */}
                                <ChevronLeft size={24} color="#1f2937" />
                            </TouchableOpacity>
                            <Heading className="text-xl">Student Profile</Heading>
                            <TouchableOpacity
                                onPress={() => router.push({ pathname: '/edit-student/[id]', params: { id: student.id } })}
                                style={tw`w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm border border-gray-100`}
                            >
                                {/* @ts-ignore */}
                                <Edit size={20} color="#2563eb" />
                            </TouchableOpacity>
                        </Box>
                    </Container>

                    <Container className="pb-10">
                        <Box className="bg-white p-6 rounded-3xl items-center mb-6 shadow-sm border border-gray-100">
                            <Box className="w-24 h-24 bg-blue-100 rounded-full items-center justify-center mb-4 border-4 border-blue-50">
                                <Text className="text-3xl font-bold text-blue-600">{student.name.charAt(0)}</Text>
                            </Box>
                            <Heading className="text-2xl">{student.name}</Heading>
                            <Text className="text-gray-500 font-medium">{student.course || 'No Course'}</Text>

                            <Box className="flex-row mt-6 gap-4">
                                <TouchableOpacity
                                    onPress={callPhone}
                                    style={tw`bg-gray-100 p-3 rounded-2xl`}
                                >
                                    {/* @ts-ignore */}
                                    <Phone size={20} color="#4b5563" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={openWhatsApp}
                                    style={tw`bg-green-100 p-3 rounded-2xl`}
                                >
                                    {/* @ts-ignore */}
                                    <MessageCircle size={20} color="#16a34a" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => student.email && Linking.openURL(`mailto:${student.email}`)}
                                    style={tw`bg-blue-100 p-3 rounded-2xl ${!student.email ? 'opacity-30' : ''}`}
                                    disabled={!student.email}
                                >
                                    {/* @ts-ignore */}
                                    <Mail size={20} color="#2563eb" />
                                </TouchableOpacity>
                            </Box>
                        </Box>

                        <Box className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
                            <SubHeading className="mb-6">Contact & Details</SubHeading>

                            <DetailItem
                                icon={User}
                                label="Father's Name"
                                value={student.fatherName}
                                iconColor="#94a3b8"
                            />
                            <DetailItem
                                icon={Phone}
                                label="Whatsapp Number"
                                value={student.phone}
                                iconColor="#16a34a"
                            />
                            {student.parentsNumber && (
                                <DetailItem
                                    icon={Phone}
                                    label="Parents Number"
                                    value={student.parentsNumber}
                                    iconColor="#94a3b8"
                                />
                            )}
                            {student.email && (
                                <DetailItem
                                    icon={Mail}
                                    label="Email"
                                    value={student.email}
                                    iconColor="#2563eb"
                                />
                            )}
                            {student.address && (
                                <DetailItem
                                    icon={MapPin}
                                    label="Address"
                                    value={student.address}
                                    iconColor="#ef4444"
                                />
                            )}
                            <Box className="flex-row justify-between pt-4 border-t border-gray-50 mt-2">
                                <Box>
                                    <Text className="text-gray-400 text-[10px] uppercase font-bold mb-1">Fee Date</Text>
                                    <Box className="flex-row items-center">
                                        {/* @ts-ignore */}
                                        <Calendar size={14} color="#4b5563" className="mr-2" />
                                        <Text className="font-bold text-gray-900">{student.feeDate}th of month</Text>
                                    </Box>
                                </Box>
                                <Box className="items-end">
                                    <Text className="text-gray-400 text-[10px] uppercase font-bold mb-1">Fee Amount</Text>
                                    <Box className="flex-row items-center">
                                        {/* @ts-ignore */}
                                        <IndianRupee size={14} color="#16a34a" className="mr-1" />
                                        <Text className="font-bold text-green-600 text-lg">₹{student.feeAmount}</Text>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>

                        <Box className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                            <SubHeading className="mb-4">Payment History</SubHeading>
                            {studentPayments.length > 0 ? (
                                studentPayments.map((p) => (
                                    <Box key={p.id} className="flex-row justify-between items-center py-4 border-b border-gray-50 last:border-0">
                                        <Box>
                                            <Text className="font-bold text-gray-900">
                                                {new Date(p.year, p.month).toLocaleString('default', { month: 'long' })} {p.year}
                                            </Text>
                                            <Text className="text-gray-400 text-[10px]">Due: {new Date(p.dueDate).toLocaleDateString()}</Text>
                                        </Box>
                                        <Box className={`${p.status === 'paid' ? 'bg-green-100' : 'bg-red-100'} px-3 py-1 rounded-full`}>
                                            <Text className={`${p.status === 'paid' ? 'text-green-600' : 'text-red-600'} text-[10px] font-bold uppercase`}>
                                                {p.status}
                                            </Text>
                                        </Box>
                                    </Box>
                                ))
                            ) : (
                                <Text className="text-gray-400 text-sm text-center py-4">No payment records yet.</Text>
                            )}
                        </Box>
                    </Container>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const DetailItem = ({ icon: Icon, label, value, iconColor }: any) => (
    <Box className="flex-row items-center mb-5">
        <Box className="w-10 h-10 bg-gray-50 rounded-xl items-center justify-center mr-4">
            {/* @ts-ignore */}
            <Icon size={20} color={iconColor} />
        </Box>
        <Box>
            <Text className="text-gray-400 text-[10px] uppercase font-bold">{label}</Text>
            <Text className="text-gray-900 font-medium">{value}</Text>
        </Box>
    </Box>
);

export default StudentDetailScreen;
