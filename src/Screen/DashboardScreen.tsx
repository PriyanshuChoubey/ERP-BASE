import React, { useMemo } from 'react';
import { Box, SafeAreaView, Container } from '../ui/Box';
import { Heading, Text } from '../ui/Typography';
import { useStore } from '../store/useStore';
import { ScrollView, View } from 'react-native';
import tw from '../utils/tailwind';
import { IndianRupee, Users, UserPlus, UserMinus, Calendar } from 'lucide-react-native';
import { StatCard } from '../components/StatCard';

const DashboardScreen = () => {
    const selectedMonth = new Date().getMonth();
    const selectedYear = new Date().getFullYear();

    const getDashboardStats = useStore((state) => state.getDashboardStats);

    const stats = useMemo(() => {
        return getDashboardStats(selectedMonth, selectedYear);
    }, [selectedMonth, selectedYear, getDashboardStats]);

    return (
        <SafeAreaView className="bg-gray-50 flex-1">
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={tw`flex-grow`}
                style={tw`flex-1`}
            >
                <View style={tw`w-full max-w-5xl mx-auto flex-1`}>
                    <Container className="pt-6 pb-24">
                        <Box className="flex-row justify-between items-center mb-6">
                            <Heading>Statistics</Heading>
                        </Box>

                        <Box className="bg-white p-4 rounded-2xl mb-8 border border-gray-100 flex-row items-center">
                            {/* @ts-ignore */}
                            <Calendar size={18} color="#4b5563" className="mr-3" />
                            <Text className="text-gray-600 font-medium">
                                {`${new Date(selectedYear, selectedMonth).toLocaleString('default', { month: 'long' })} ${selectedYear}`}
                            </Text>
                        </Box>

                        <Box className="flex-row flex-wrap justify-between">
                            <StatCard
                                title="Total Students"
                                value={stats.totalStudents}
                                color="text-blue-600"
                                icon={Users}
                                subValue="Active students"
                            />
                            <StatCard
                                title="Revenue Collected"
                                value={`₹${stats.totalRevenueCollected}`}
                                color="text-green-600"
                                icon={IndianRupee}
                                subValue="Received this month"
                            />
                            <StatCard
                                title="Revenue Left"
                                value={`₹${stats.totalRevenueLeft}`}
                                color="text-red-600"
                                icon={IndianRupee}
                                subValue="Pending collection"
                            />
                            <StatCard
                                title="New Joined"
                                value={stats.newStudentsJoined}
                                color="text-orange-600"
                                icon={UserPlus}
                                subValue="Last 30 days"
                            />
                            <StatCard
                                title="Students Left"
                                value={stats.studentsLeft}
                                color="text-gray-600"
                                icon={UserMinus}
                                subValue="Last 30 days"
                            />
                        </Box>

                        <Box className="mt-4 bg-blue-600 p-6 rounded-3xl items-center shadow-lg shadow-blue-200">
                            <Text className="text-blue-100 mb-2">Total Projected Revenue</Text>
                            <Heading className="text-white text-3xl">₹{stats.totalRevenueCollected + stats.totalRevenueLeft}</Heading>
                        </Box>
                    </Container>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default DashboardScreen;
