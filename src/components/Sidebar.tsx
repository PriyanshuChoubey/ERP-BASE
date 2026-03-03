import React, { memo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Home, Users, CreditCard, User, Plus, LogOut } from 'lucide-react-native';
import { useRouter, usePathname } from 'expo-router';
import tw from '../utils/tailwind';
import { Text } from '../ui/Typography';
import { Box } from '../ui/Box';
import { useStore } from '../store/useStore';

// Memoized Icon helper
const SidebarIcon = memo(({ icon: Icon, color, size = 22 }: { icon: any, color: string, size?: number }) => (
    /* @ts-ignore */
    <Icon size={size} color={color} />
));

const Sidebar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const setUser = useStore((state) => state.setUser);
    const user = useStore((state) => state.user);

    const navItems = [
        { name: 'Dashboard', path: '/', icon: Home },
        { name: 'Student List', path: '/list', icon: Users },
        { name: 'Payments', path: '/payments', icon: CreditCard },
        { name: 'Profile', path: '/profile', icon: User },
    ];

    const handleLogout = () => {
        setUser(null);
        router.replace('/login');
    };

    return (
        <Box className="w-64 bg-white border-r border-gray-300 h-full p-6 justify-between">
            <View>
                <Box className="flex-row items-center mb-10 px-2">
                    <Box className="w-10 h-10 bg-blue-600 rounded-xl items-center justify-center mr-3">
                        <Box className="w-5 h-5 bg-white rounded-md opacity-20" />
                    </Box>
                    <Text className="text-xl font-bold text-gray-900">CoachApp</Text>
                </Box>

                <Box className="mb-8">
                    <TouchableOpacity
                        onPress={() => router.push('/add-student')}
                        style={tw`bg-blue-600 flex-row items-center justify-center py-3 rounded-2xl shadow-lg shadow-blue-200 mb-8`}
                    >
                        {/* @ts-ignore */}
                        <Plus size={20} color="white" className="mr-2" />
                        <Text className="text-white font-bold">New Student</Text>
                    </TouchableOpacity>
                </Box>

                {navItems.map((item) => {
                    const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
                    return (
                        <TouchableOpacity
                            key={item.path}
                            onPress={() => router.push(item.path as any)}
                            style={tw`flex-row items-center px-4 py-3.5 rounded-xl mb-2 ${isActive ? 'bg-blue-50' : ''}`}
                        >
                            <SidebarIcon icon={item.icon} color={isActive ? '#2563eb' : '#9ca3af'} />
                            <Text className={`ml-3 font-bold ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
                                {item.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <Box className="pt-6 border-t border-gray-100">
                <Box className="flex-row items-center mb-6 px-2">
                    <Box className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-3">
                        <Text className="text-gray-600 font-bold">{user?.name?.charAt(0)}</Text>
                    </Box>
                    <Box className="flex-1">
                        <Text className="text-sm font-bold text-gray-900" numberOfLines={1}>{user?.name}</Text>
                        <Text className="text-[10px] text-gray-400" numberOfLines={1}>Pro Coach</Text>
                    </Box>
                </Box>
                <TouchableOpacity
                    onPress={handleLogout}
                    style={tw`flex-row items-center px-4 py-3 rounded-xl bg-red-50`}
                >
                    {/* @ts-ignore */}
                    <LogOut size={20} color="#ef4444" />
                    <Text className="ml-3 font-bold text-red-500">Logout</Text>
                </TouchableOpacity>
            </Box>
        </Box>
    );
};

export default Sidebar;
