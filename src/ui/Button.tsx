import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, ActivityIndicator } from 'react-native';
import { Text } from './Typography';
import tw from '../utils/tailwind';

interface Props extends TouchableOpacityProps {
    label: string;
    variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
    loading?: boolean;
    className?: string;
    labelClassName?: string;
}

export const Button: React.FC<Props> = ({
    label,
    variant = 'primary',
    loading = false,
    className = '',
    labelClassName = '',
    disabled,
    ...props
}) => {
    const getVariantStyle = () => {
        switch (variant) {
            case 'primary':
                return 'bg-blue-600';
            case 'secondary':
                return 'bg-gray-600';
            case 'danger':
                return 'bg-red-500';
            case 'outline':
                return 'bg-transparent border border-blue-600';
            case 'ghost':
                return 'bg-transparent';
            default:
                return 'bg-blue-600';
        }
    };

    const getLabelStyle = () => {
        switch (variant) {
            case 'outline':
                return 'text-blue-600';
            case 'ghost':
                return 'text-blue-600';
            default:
                return 'text-white';
        }
    };

    return (
        <TouchableOpacity
            disabled={disabled || loading}
            style={tw.style(
                `px-4 py-3 rounded-xl flex-row justify-center items-center ${getVariantStyle()} ${disabled ? 'opacity-50' : ''
                } ${className}`
            )}
            activeOpacity={0.7}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? '#2563eb' : 'white'} />
            ) : (
                <Text className={`font-semibold text-base ${getLabelStyle()} ${labelClassName}`}>
                    {label}
                </Text>
            )}
        </TouchableOpacity>
    );
};
