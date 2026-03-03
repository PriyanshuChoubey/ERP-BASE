import React, { memo } from 'react';
import { Tabs, useRouter } from 'expo-router';
import { TouchableOpacity, Platform, View, useWindowDimensions } from 'react-native';
import { Home, Users, CreditCard, User, Plus } from 'lucide-react-native';
import tw from '../../src/utils/tailwind';
import Sidebar from '../../src/components/Sidebar';

// Styles for Mobile
const TAB_BAR_STYLE = tw.style(`h-20 bg-white border-t border-gray-100 px-2 pb-5 pt-2`);
const LABEL_STYLE = tw`text-[10px] font-bold`;
const PLUS_BUTTON_STYLE = tw`-mt-8 w-16 h-16 bg-blue-600 rounded-full items-center justify-center shadow-lg shadow-blue-300 border-4 border-white`;

// Memoized Icon for Tabs
const TabIcon = memo(({ icon: Icon, color }: { icon: any, color: string }) => (
    /* @ts-ignore */
    <Icon size={24} color={color} />
));

export default function TabLayout() {
    const { width } = useWindowDimensions();
    const router = useRouter();

    // Decide logic based on screen width (standard mobile breakpoint 768px)
    const isMobile = width < 768;

    return (
        <View style={tw`flex-1 ${isMobile ? 'flex-col' : 'flex-row'} bg-gray-50`}>
            {/* Show sidebar only on large screens (Web/Tablet) */}
            {!isMobile && <Sidebar />}

            <View style={tw`flex-1`}>
                <Tabs
                    screenOptions={{
                        headerShown: false,
                        // Show bottom tab bar ONLY on mobile screens
                        tabBarStyle: isMobile ? TAB_BAR_STYLE : { display: 'none' },
                        tabBarActiveTintColor: '#2563eb',
                        tabBarInactiveTintColor: '#9ca3af',
                        tabBarLabelStyle: LABEL_STYLE,
                    }}
                >
                    <Tabs.Screen
                        name="index"
                        options={{
                            title: 'Home',
                            tabBarIcon: ({ color }) => <TabIcon icon={Home} color={color} />,
                        }}
                    />
                    <Tabs.Screen
                        name="list"
                        options={{
                            title: 'List',
                            tabBarIcon: ({ color }) => <TabIcon icon={Users} color={color} />,
                        }}
                    />
                    <Tabs.Screen
                        name="add"
                        options={{
                            title: '',
                            tabBarButton: () => !isMobile ? null : (
                                <TouchableOpacity
                                    onPress={() => router.push('/add-student')}
                                    style={PLUS_BUTTON_STYLE}
                                    activeOpacity={0.8}
                                >
                                    {/* @ts-ignore */}
                                    <Plus size={32} color="white" />
                                </TouchableOpacity>
                            ),
                        }}
                    />
                    <Tabs.Screen
                        name="payments"
                        options={{
                            title: 'Payments',
                            tabBarIcon: ({ color }) => <TabIcon icon={CreditCard} color={color} />,
                        }}
                    />
                    <Tabs.Screen
                        name="profile"
                        options={{
                            title: 'Profile',
                            tabBarIcon: ({ color }) => <TabIcon icon={User} color={color} />,
                        }}
                    />
                </Tabs>
            </View>
        </View>
    );
}
