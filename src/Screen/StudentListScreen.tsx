import React, { useState, useMemo } from 'react';
import { Box, SafeAreaView, Container } from '../ui/Box';
import { Heading, Text } from '../ui/Typography';
import { Input } from '../ui/Input';
import { useStore } from '../store/useStore';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { StudentCard } from '../components/StudentCard';
import { Search, UserPlus } from 'lucide-react-native';
import tw from '../utils/tailwind';
import { useRouter } from 'expo-router';

const StudentListScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const students = useStore((state) => state.students);
    const router = useRouter();

    const filteredStudents = useMemo(() => {
        return students.filter(
            (student) =>
                student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (student.phone && student.phone.includes(searchQuery))
        );
    }, [students, searchQuery]);

    return (
        <SafeAreaView className="bg-gray-50 flex-1">
            <View style={tw`w-full max-w-5xl mx-auto flex-1`}>
                <Container className="pt-6 flex-1">
                    <Box className="flex-row justify-between items-center mb-6">
                        <Heading>Total Students</Heading>
                        <TouchableOpacity
                            onPress={() => router.push('/add-student')}
                            style={tw`bg-blue-600 p-2 rounded-xl`}
                        >
                            {/* @ts-ignore */}
                            <UserPlus size={20} color="white" />
                        </TouchableOpacity>
                    </Box>

                    <Box className="relative mb-6">
                        <Input
                            placeholder="Search by name or phone..."
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            className="pl-12 bg-white border-gray-200"
                            containerClassName="mb-0"
                        />
                        <Box className="absolute left-4 top-3.5">
                            {/* @ts-ignore */}
                            <Search size={20} color="#9ca3af" />
                        </Box>
                    </Box>

                    <FlatList
                        data={filteredStudents}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <StudentCard
                                name={item.name}
                                course={item.course || 'No Course'}
                                fee={item.feeAmount}
                                onPress={() => router.push({ pathname: '/student/[id]', params: { id: item.id } })}
                            />
                        )}
                        ListEmptyComponent={
                            <Box className="items-center py-20">
                                <Text className="text-gray-400">No students found</Text>
                            </Box>
                        }
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={tw`pb-32`}
                        style={tw`flex-1`}
                    />
                </Container>
            </View>
        </SafeAreaView>
    );
};

export default StudentListScreen;
