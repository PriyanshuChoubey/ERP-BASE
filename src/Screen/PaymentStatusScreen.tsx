import React, { useState, useMemo } from 'react';
import { Box, SafeAreaView, Container } from '../ui/Box';
import { Heading, Text } from '../ui/Typography';
import { useStore } from '../store/useStore';
import { FlatList, TouchableOpacity, Alert, Linking, View } from 'react-native';
import tw from '../utils/tailwind';
import { Calendar, ChevronDown } from 'lucide-react-native';
import { StudentCard } from '../components/StudentCard';
import { useRouter } from 'expo-router';

const PaymentStatusScreen = () => {
    const [activeTab, setActiveTab] = useState<'paid' | 'upcoming' | 'due'>('due');
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    const { students, payments, togglePaymentStatus } = useStore();
    const router = useRouter();

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const filteredData = useMemo(() => {
        const today = new Date();
        const currentDay = today.getDate();
        const isCurrentMonth = selectedMonth === today.getMonth() && selectedYear === today.getFullYear();

        return students.map(student => {
            const payment = payments.find(
                p => p.studentId === student.id && p.month === selectedMonth && p.year === selectedYear
            );

            let calculatedStatus: 'paid' | 'upcoming' | 'due' = 'upcoming';

            if (payment?.status === 'paid') {
                calculatedStatus = 'paid';
            } else if (isCurrentMonth) {
                calculatedStatus = currentDay > student.feeDate ? 'due' : 'upcoming';
            } else {
                const checkDate = new Date(selectedYear, selectedMonth, student.feeDate);
                calculatedStatus = today > checkDate ? 'due' : 'upcoming';
            }

            return {
                ...student,
                calculatedStatus
            };
        }).filter(item => item.calculatedStatus === activeTab);
    }, [students, payments, selectedMonth, selectedYear, activeTab]);

    const handleSendReminder = (student: any) => {
        const message = `Hello ${student.name}, this is a reminder regarding your coaching fee of ₹${student.feeAmount} which was due on ${student.feeDate}th of ${months[selectedMonth]}. Please pay at your earliest. Thank you!`;
        const url = `whatsapp://send?phone=${student.phone}&text=${encodeURIComponent(message)}`;

        Linking.canOpenURL(url).then(supported => {
            if (supported) {
                Linking.openURL(url);
            } else {
                Alert.alert("Error", "WhatsApp is not installed");
            }
        });
    };

    const Tab = ({ label, type }: { label: string, type: 'paid' | 'upcoming' | 'due' }) => (
        <TouchableOpacity
            onPress={() => setActiveTab(type)}
            style={tw`flex-1 items-center pb-3 border-b-2 ${activeTab === type ? 'border-blue-600' : 'border-transparent'}`}
        >
            <Box className="flex-row items-center">
                <Text className={`font-bold ${activeTab === type ? 'text-blue-600' : 'text-gray-400'}`}>{label}</Text>
                <Box className={`ml-2 px-1.5 py-0.5 rounded-full ${activeTab === type ? 'bg-blue-600' : 'bg-gray-200'}`}>
                    <Text className={`text-[10px] font-bold ${activeTab === type ? 'text-white' : 'text-gray-500'}`}>
                        {students.filter(s => {
                            const p = payments.find(p => p.studentId === s.id && p.month === selectedMonth && p.year === selectedYear);
                            if (p?.status === 'paid') return type === 'paid';
                            const today = new Date();
                            const checkDate = new Date(selectedYear, selectedMonth, s.feeDate);
                            const status = today > checkDate ? 'due' : 'upcoming';
                            return status === type;
                        }).length}
                    </Text>
                </Box>
            </Box>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView className="bg-gray-50 flex-1">
            <View style={tw`w-full max-w-5xl mx-auto flex-1`}>
                <Container className="pt-6 flex-1">
                    <Box className="flex-row justify-between items-center mb-6">
                        <Heading>Payment Status</Heading>
                        <TouchableOpacity style={tw`bg-white p-2 rounded-2xl flex-row items-center px-4 border border-gray-100 shadow-sm`}>
                            {/* @ts-ignore */}
                            <Calendar size={16} color="#4b5563" className="mr-2" />
                            <Text className="text-gray-900 font-bold text-xs">{months[selectedMonth]}</Text>
                            {/* @ts-ignore */}
                            <ChevronDown size={14} color="#9ca3af" className="ml-2" />
                        </TouchableOpacity>
                    </Box>

                    <Box className="flex-row mb-6 mt-2">
                        <Tab label="Due" type="due" />
                        <Tab label="Upcoming" type="upcoming" />
                        <Tab label="Paid" type="paid" />
                    </Box>

                    <FlatList
                        data={filteredData}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <StudentCard
                                name={item.name}
                                course={item.course || 'No Course'}
                                fee={item.feeAmount}
                                status={item.calculatedStatus}
                                onRemind={() => handleSendReminder(item)}
                                onToggleStatus={() => togglePaymentStatus(item.id, selectedMonth, selectedYear)}
                                onPress={() => router.push({ pathname: '/student/[id]', params: { id: item.id } })}
                            />
                        )}
                        ListEmptyComponent={
                            <Box className="items-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                                <Text className="text-gray-400 font-medium">No students in this category</Text>
                            </Box>
                        }
                        contentContainerStyle={tw`pb-20`}
                        showsVerticalScrollIndicator={false}
                        style={tw`flex-1`}
                    />
                </Container>
            </View>
        </SafeAreaView>
    );
};

export default PaymentStatusScreen;
