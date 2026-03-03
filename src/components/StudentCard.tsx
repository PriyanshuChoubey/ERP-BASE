import React, { memo } from 'react';
import { TouchableOpacity, Switch, View } from 'react-native';
import { Box } from '../ui/Box';
import { Text } from '../ui/Typography';
import { ChevronRight, MessageCircle, CheckCircle2, Circle } from 'lucide-react-native';
import tw from '../utils/tailwind';

interface StudentCardProps {
    name: string;
    course: string;
    fee: number;
    status?: 'paid' | 'due' | 'upcoming';
    onPress?: () => void;
    onRemind?: () => void;
    onToggleStatus?: () => void;
}

export const StudentCard = memo(({
    name,
    course,
    fee,
    status,
    onPress,
    onRemind,
    onToggleStatus
}: StudentCardProps) => (
    <TouchableOpacity
        onPress={onPress}
        style={tw`bg-white p-4 rounded-3xl mb-4 border border-gray-100 shadow-sm`}
        activeOpacity={0.7}
    >
        <Box className="flex-row justify-between items-start mb-3">
            <Box className="flex-row">
                <Box className="w-12 h-12 bg-blue-50 rounded-2xl items-center justify-center mr-4">
                    <Text className="font-bold text-blue-600 text-lg">{name.charAt(0)}</Text>
                </Box>
                <Box>
                    <Text className="font-bold text-gray-900 text-base">{name}</Text>
                    <Text className="text-gray-500 text-xs">{course}</Text>
                </Box>
            </Box>
            <Box className="flex-row items-center">
                {onToggleStatus && (
                    <TouchableOpacity
                        onPress={(e) => {
                            e.stopPropagation();
                            onToggleStatus();
                        }}
                        style={tw`mr-3`}
                    >
                        {/* @ts-ignore */}
                        {status === 'paid' ? <CheckCircle2 size={28} color="#16a34a" /> : <Circle size={28} color="#d1d5db" />}
                    </TouchableOpacity>
                )}
                {/* @ts-ignore */}
                <ChevronRight size={18} color="#d1d5db" />
            </Box>
        </Box>

        <Box className="flex-row justify-between items-center pt-3 border-t border-gray-50">
            <Box>
                <Text className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Monthly Fee</Text>
                <Text className="font-bold text-gray-900 text-lg">₹{fee}</Text>
            </Box>

            {status === 'due' && onRemind && (
                <TouchableOpacity
                    onPress={(e) => {
                        e.stopPropagation();
                        onRemind();
                    }}
                    style={tw`bg-green-600 flex-row items-center px-4 py-2 rounded-xl shadow-sm shadow-green-100`}
                >
                    {/* @ts-ignore */}
                    <MessageCircle size={14} color="white" className="mr-2" />
                    <Text className="text-white font-bold text-xs">Remind</Text>
                </TouchableOpacity>
            )}

            {status === 'paid' && (
                <Box className="bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                    <Text className="text-green-600 text-[10px] font-bold uppercase">Payment Done</Text>
                </Box>
            )}

            {status === 'due' && !onRemind && (
                <Box className="bg-red-50 px-3 py-1.5 rounded-full border border-red-100">
                    <Text className="text-red-600 text-[10px] font-bold uppercase">Pending</Text>
                </Box>
            )}

            {status === 'upcoming' && (
                <Box className="bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                    <Text className="text-blue-600 text-[10px] font-bold uppercase">Upcoming</Text>
                </Box>
            )}
        </Box>
    </TouchableOpacity>
));
