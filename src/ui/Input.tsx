import React from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import { Text } from './Typography';
import tw from '../utils/tailwind';

interface Props extends TextInputProps {
    label?: string;
    error?: string;
    containerClassName?: string;
    className?: string;
}

export const Input: React.FC<Props> = ({
    label,
    error,
    containerClassName = '',
    className = '',
    ...props
}) => {
    return (
        <View style={tw.style(`mb-4 ${containerClassName}`)}>
            {label && (
                <Text className="text-sm font-medium text-gray-700 mb-1 ml-1">{label}</Text>
            )}
            <TextInput
                style={tw.style(
                    `bg-gray-50 border ${error ? 'border-red-500' : 'border-gray-200'
                    } rounded-xl px-4 py-3 text-gray-900 text-base ${className}`
                )}
                placeholderTextColor="#9ca3af"
                {...props}
            />
            {error && (
                <Text className="text-xs text-red-500 mt-1 ml-1">{error}</Text>
            )}
        </View>
    );
};
