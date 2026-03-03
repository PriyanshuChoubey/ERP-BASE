import React from 'react';
import { Text as RNText, TextProps, TextStyle } from 'react-native';
import tw from '../utils/tailwind';

interface Props extends TextProps {
    className?: string;
}

export const Text: React.FC<Props> = ({ className, style, ...props }) => {
    return (
        <RNText
            style={[tw.style(className), style as TextStyle]}
            {...props}
        />
    );
};

export const Heading: React.FC<Props> = ({ className, ...props }) => {
    return <Text className={`text-2xl font-bold text-gray-900 ${className}`} {...props} />;
};

export const SubHeading: React.FC<Props> = ({ className, ...props }) => {
    return <Text className={`text-lg font-semibold text-gray-700 ${className}`} {...props} />;
};
