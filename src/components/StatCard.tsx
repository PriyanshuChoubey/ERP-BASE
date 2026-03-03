import React, { memo } from 'react';
import { Box } from '../ui/Box';
import { Text, Heading } from '../ui/Typography';
import { LucideIcon } from 'lucide-react-native';

interface StatCardProps {
    title: string;
    value: string | number;
    color: string;
    icon: LucideIcon;
    subValue?: string;
}

// Memoize to prevent re-renders when switching tabs
export const StatCard = memo(({ title, value, color, icon: Icon, subValue }: StatCardProps) => (
    <Box className={`w-[48%] bg-white p-5 rounded-3xl mb-4 border border-gray-100 shadow-sm shadow-gray-200`}>
        <Box className={`w-10 h-10 rounded-xl items-center justify-center mb-4 ${color.replace('text-', 'bg-').replace('600', '100')}`}>
            {/* @ts-ignore */}
            <Icon size={20} color={color.includes('blue') ? '#2563eb' : color.includes('green') ? '#16a34a' : color.includes('red') ? '#dc2626' : color.includes('orange') ? '#ea580c' : '#4b5563'} />
        </Box>
        <Text className="text-gray-500 text-xs font-medium mb-1">{title}</Text>
        <Heading className="text-xl">{value}</Heading>
        {subValue && <Text className="text-gray-400 text-[10px] mt-1">{subValue}</Text>}
    </Box>
));
