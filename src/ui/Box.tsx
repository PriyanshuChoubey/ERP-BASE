import React from 'react';
import { View, ViewProps, SafeAreaView as RNSafeAreaView, Platform } from 'react-native';
import tw from '../utils/tailwind';

interface Props extends ViewProps {
    className?: string;
}

export const Box: React.FC<Props> = ({ className, style, ...props }) => {
    return <View style={[tw.style(className), style]} {...props} />;
};

export const SafeAreaView: React.FC<Props> = ({ className, style, ...props }) => {
    // On web, we want to ensure the safe area view takes full height but allows scrolling
    const baseStyle = Platform.OS === 'web' ? 'flex-1' : 'flex-1 bg-white';
    return <RNSafeAreaView style={[tw.style(`${baseStyle} ${className}`), style]} {...props} />;
};

export const Container: React.FC<Props> = ({ className, ...props }) => {
    return <Box className={`px-4 ${className}`} {...props} />;
};
