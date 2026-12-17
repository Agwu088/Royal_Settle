import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo, Feather, Foundation } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import Padlock from '@/assets/images/padlock.svg';

const Thrift = () => {

    const params = useLocalSearchParams();
    // Default to the empty state (false), unless we intentionally route here after
    // creating a new thrift plan (e.g. from Success Drawer passing newThrift: 'true')
    const [hasPlans, setHasPlans] = useState(params.newThrift === 'true');

    useEffect(() => {
        if (params.newThrift === 'true') {
            setHasPlans(true);
        }
    }, [params.newThrift]);

    const createThrift = () => {
        router.push("/createThrift");
    }

    if (!hasPlans) {
        return (
            <SafeAreaView className="flex-1 bg-[#F4F4F4]">
                <View className="flex-1">
                    {/* Simple Header for Empty State */}
                    <View className="items-center mt-[5%] mb-6">
                        <Text className="text-[24px] font-[600] text-center text-[#000] leading-tight">
                            Thrift plan(s)
                        </Text>
                    </View>

                    {/* Main Empty State Card */}
                    <View className="h-[78%] bg-white mx-[5%] mb-[8%] mt-[2%] rounded-[30px] p-6">
                        {/* Top Texts */}
                        <View>
                            <Text className="text-[16px] font-[600] text-[#000] mb-1 leading-tight">Create a thrift plan</Text>
                            <Text className="text-[11px] text-[#636A67] font-inter">Set up goals and save towards it.</Text>
                        </View>

                        {/* Centered Empty State Content */}
                        <View className="flex-1 items-center justify-center">
                            <View className="w-[100px] h-[100px] border border-[#f3ebfa] rounded-full items-center justify-center mb-6">
                                <Foundation name="graph-pie" size={75} color="#240046" />
                            </View>

                            <Text className="text-[16px] font-[600] text-[#000] mb-2 leading-tight">No active Thrift plan yet.</Text>
                            <Text className="text-[11px] text-[#888] text-center w-[75%] font-inter">All your active thrift plan will appear here.</Text>
                        </View>

                        {/* Bottom Right Floating Button - matching screenshot */}
                        <TouchableOpacity
                            className="absolute bottom-9 right-6 bg-[#F4F4FB] pl-3 pr-4 py-3 rounded-full flex-row items-center gap-1 shadow-sm"
                            onPress={createThrift}
                        >
                            <View className="w-5 h-5 rounded-full bg-[#A6A8AB] items-center justify-center mr-1">
                                <Entypo name="plus" size={14} color="#240046" />
                            </View>
                            <Text className="text-[#240046] font-bold text-[13px]">Create Thrift</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-[#F4F4F4]">
            <View className="flex-1">
                {/* Header */}
                <View className="flex-row items-center justify-between px-[5%] mt-4 mb-6">
                    <TouchableOpacity
                        className="w-10 h-10 rounded-full border border-gray-200 items-center justify-center bg-white"
                        onPress={() => router.back()}
                    >
                        <Entypo name="chevron-small-left" size={24} color="#141414" />
                    </TouchableOpacity>

                    <Text className="text-[20px] font-bold text-center text-[#000] leading-tight">Thrift plan(s)</Text>

                    <TouchableOpacity className="w-10 h-10 items-center justify-center">
                        <Entypo name="dots-three-horizontal" size={20} color="#141414" />
                    </TouchableOpacity>
                </View>

                {/* Dropdown Selector */}
                <View className="items-center mb-6">
                    <TouchableOpacity className="flex-row items-center bg-white px-4 py-2 rounded-full border border-gray-200">
                        <Feather name="pie-chart" size={16} color="#141414" className="mr-2" />
                        <Text className="text-[12px] font-[500] text-[#141414] mx-2 font-inter">House rent 2026</Text>
                        <Entypo name="chevron-small-down" size={20} color="#141414" />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
                    {/* Stacked Thrift Cards */}
                    <View className="mx-[5%] mb-10">
                        {/* Back Stacked Card */}
                        <View className="mx-9 h-[38px] -mb-[23px] rounded-t-[20px] bg-[#6A6286]" />
                        {/* Middle Stacked Card */}
                        <View className="mx-4 h-[38px] -mb-[23px] rounded-t-[22px] bg-[#1C2A28]" />

                        {/* Main Card */}
                        <View className="rounded-[24px] overflow-hidden shadow-md bg-[#240046] relative">
                            {/* Card Gradient Background */}
                            <Svg
                                style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
                                width="100%"
                                height="100%"
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                            >
                                <Defs>
                                    <LinearGradient id="thriftCardGradient" x1="0.25" y1="0" x2="0.75" y2="1">
                                        <Stop offset="0%" stopColor="#3E3B63" />
                                        <Stop offset="45%" stopColor="#2A174D" />
                                        <Stop offset="100%" stopColor="#1E013E" />
                                    </LinearGradient>
                                </Defs>
                                <Rect x="0" y="0" width="100" height="100" fill="url(#thriftCardGradient)" />
                            </Svg>

                            {/* Bottom-Center Royal Settle R Watermark */}
                            <View className="absolute bottom-3 left-0 right-0 items-center" pointerEvents="none">
                                <Svg width={52} height={64} viewBox="36 3 36 46" fill="none">
                                    <Path
                                        d="M56.9231 33.1184C64.9952 33.1184 71.5389 26.5746 71.5389 18.5025C71.5389 10.4304 64.9952 3.88672 56.9231 3.88672H36.4609V33.1184H56.9231Z"
                                        fill="#FFFFFF"
                                        fillOpacity={0.14}
                                    />
                                    <Path
                                        d="M36.4609 3.88672L71.5389 47.7342H48.1536L36.4609 33.1184V3.88672Z"
                                        fill="#FFFFFF"
                                        fillOpacity={0.14}
                                    />
                                    <Path
                                        d="M59.644 32.8656C58.7624 33.0315 57.8529 33.1184 56.9231 33.1184H36.4609V3.88672L59.644 32.8656Z"
                                        fill="#FFFFFF"
                                        fillOpacity={0.08}
                                    />
                                </Svg>
                            </View>

                            <View className="px-6 pt-5 pb-6">
                                {/* Card Header */}
                                <View className="flex-row items-center justify-between mb-6">
                                    <View className="flex-row items-center flex-1 mr-2">
                                        <View className="w-8 h-8 bg-white rounded-[10px] items-center justify-center mr-3">
                                            <Svg width={20} height={20} viewBox="8 8 22 22" fill="none">
                                                <Path
                                                    d="M28.6702 13.9504C28.0302 11.7804 26.2202 9.97039 24.0502 9.33039C22.4002 8.85039 21.2602 8.89039 20.4702 9.48039C19.5202 10.1904 19.4102 11.4704 19.4102 12.3804V14.8704C19.4102 17.3304 20.5302 18.5804 22.7302 18.5804H25.6002C26.5002 18.5804 27.7902 18.4704 28.5002 17.5204C29.1102 16.7404 29.1602 15.6004 28.6702 13.9504Z"
                                                    fill="#240046"
                                                />
                                                <Path
                                                    opacity={0.4}
                                                    d="M25.9114 20.3601C25.6514 20.0601 25.2714 19.8902 24.8814 19.8902H21.3014C19.5414 19.8902 18.1114 18.4601 18.1114 16.7001V13.1201C18.1114 12.7301 17.9414 12.3502 17.6414 12.0902C17.3514 11.8302 16.9514 11.7102 16.5714 11.7602C14.2214 12.0602 12.0614 13.3501 10.6514 15.2901C9.23136 17.2401 8.71136 19.6201 9.16136 22.0001C9.81136 25.4401 12.5614 28.1902 16.0114 28.8402C16.5614 28.9502 17.1114 29.0002 17.6614 29.0002C19.4714 29.0002 21.2214 28.4401 22.7114 27.3502C24.6514 25.9402 25.9414 23.7801 26.2414 21.4302C26.2914 21.0401 26.1714 20.6501 25.9114 20.3601Z"
                                                    fill="#240046"
                                                />
                                            </Svg>
                                        </View>
                                        <Text className="text-white text-[17px] font-familjen-medium" numberOfLines={1}>
                                            House rent 2026
                                        </Text>
                                    </View>

                                    <View className="flex-row items-center gap-2">
                                        <Padlock width={26} height={26} />
                                        <Svg width={19} height={19} viewBox="0 0 21 21" fill="none">
                                            <Path
                                                d="M14.5451 1.70117H10.9723C8.03747 1.70117 6.84653 2.86659 6.8125 5.74187H9.44108C13.0139 5.74187 14.6727 7.40068 14.6727 10.9735V13.6021C17.548 13.5681 18.7134 12.3771 18.7134 9.4423V5.86947C18.7134 2.89211 17.5225 1.70117 14.5451 1.70117Z"
                                                fill="#FFFFFF"
                                                fillOpacity={0.28}
                                            />
                                            <Path
                                                d="M13.6125 10.974V14.5468C13.6125 17.5241 12.4216 18.7151 9.44425 18.7151H5.87142C2.89407 18.7151 1.70312 17.5241 1.70312 14.5468V10.974C1.70312 7.99661 2.89407 6.80566 5.87142 6.80566H9.44425C12.4216 6.80566 13.6125 7.99661 13.6125 10.974Z"
                                                fill="#D7DCE2"
                                            />
                                        </Svg>
                                        <View className="bg-[#EEF0F4] px-3 py-1 rounded-full">
                                            <Text className="text-[#0A7A3E] text-[11px] font-inter-medium">Active</Text>
                                        </View>
                                    </View>
                                </View>

                                {/* Balances */}
                                <View className="flex-row justify-between mb-5">
                                    <View>
                                        <Text className="text-white/65 text-[9.26px] font-familjen-medium mb-1">Thrift Balance</Text>
                                        <Text className="text-white text-[23.16px] font-familjen-medium">₦20,432.05</Text>
                                    </View>
                                    <View className="items-end">
                                        <Text className="text-white/65 text-[9.26px] font-familjen-medium mb-1">Desired Goal</Text>
                                        <Text className="text-white text-[23.16px] font-familjen-medium">₦200,432.05</Text>
                                    </View>
                                </View>

                                {/* Details */}
                                <View className="flex-row justify-between items-start mb-6">
                                    <View>
                                        <Text className="text-white/65 text-[9.26px] font-familjen-medium mb-1">Frequency</Text>
                                        <Text className="text-white text-[12.83px] font-familjen-medium">Monthly</Text>
                                    </View>
                                    <View className="items-end">
                                        <Text className="text-white/65 text-[9.26px] font-familjen-medium mb-1">Maturity date</Text>
                                        <Text className="text-white text-[12.83px] font-familjen-medium">04-09-2027</Text>
                                    </View>
                                </View>

                                {/* Progress Bar */}
                                <View className="flex-row items-center justify-end">
                                    <View className="h-[8px] w-[100px] bg-white/65 rounded-full overflow-hidden mr-1">
                                        <View className="h-full bg-white w-[80%] rounded-full" />
                                    </View>
                                    <Text className="text-white text-[13px] font-inter-medium">80%</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Actions Section */}
                    <View className="items-center mt-6 px-[5%]">
                        <TouchableOpacity
                            onPress={createThrift}
                            className="w-14 h-14 bg-[#ECECF0] rounded-full items-center justify-center mb-4"
                        >
                            <Entypo name="plus" size={28} color="#666" />
                        </TouchableOpacity>

                        <Text className="text-[16px] font-[500] text-[#292D32] leading-tight mb-2">Create new thrift plan</Text>
                        <Text className="text-[12px] text-[#636A67] mb-8 text-center px-6">
                            Create a new thrift & save towards your goal.
                        </Text>

                        {/* Action Buttons */}
                        <TouchableOpacity className="w-full bg-[#F2F3FF] py-4 rounded-full mb-4 items-center border border-gray-200">
                            <Text className="text-[#1E125C] font-[500] text-[14px]"> + Add to money to thrift</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={createThrift}
                            className="w-full bg-transparent py-4 rounded-full border border-gray-200 items-center"
                        >
                            <Text className="text-[#240046] font-[500] text-[14px]"> + Create new thrift plan</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}

export default Thrift;