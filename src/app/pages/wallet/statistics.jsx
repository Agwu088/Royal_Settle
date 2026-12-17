import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Svg, { Circle, Defs, G, Path, RadialGradient, Stop } from 'react-native-svg';
import Medal from "@/assets/images/medal.svg";

const PIE_DATA = [
    { label: 'Others', percentage: 15, color: '#755F90' },
    { label: 'Electricity', percentage: 20, color: '#4A1886' },
    { label: 'Daily essentials', percentage: 65, color: '#20063C' },
];

const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees * Math.PI) / 180;
    return {
        x: cx + radius * Math.sin(angleInRadians),
        y: cy - radius * Math.cos(angleInRadians),
    };
};

/**
 * Builds an SVG path for a pie sector with tangent-continuous rounded outer corners.
 */
const createRoundedPieSlicePath = (cx, cy, radius, startAngle, endAngle, cornerRadius = 8) => {
    const sweep = endAngle - startAngle;
    const clampedCorner = Math.min(cornerRadius, radius * 0.45);
    const dAngleRad = Math.asin(clampedCorner / (radius - clampedCorner));
    const dAngleDeg = (dAngleRad * 180) / Math.PI;

    if (2 * dAngleDeg >= sweep) {
        const start = polarToCartesian(cx, cy, radius, startAngle);
        const end = polarToCartesian(cx, cy, radius, endAngle);
        const largeArc = sweep > 180 ? 1 : 0;
        return `M ${cx} ${cy} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
    }

    const rTan = Math.sqrt((radius - clampedCorner) ** 2 - clampedCorner ** 2);
    const theta1 = startAngle + dAngleDeg;
    const theta2 = endAngle - dAngleDeg;

    const pTan1 = polarToCartesian(cx, cy, rTan, startAngle);
    const pArc1 = polarToCartesian(cx, cy, radius, theta1);
    const pArc2 = polarToCartesian(cx, cy, radius, theta2);
    const pTan2 = polarToCartesian(cx, cy, rTan, endAngle);
    const largeArc = theta2 - theta1 > 180 ? 1 : 0;

    return [
        `M ${cx} ${cy}`,
        `L ${pTan1.x} ${pTan1.y}`,
        `A ${clampedCorner} ${clampedCorner} 0 0 1 ${pArc1.x} ${pArc1.y}`,
        `A ${radius} ${radius} 0 ${largeArc} 1 ${pArc2.x} ${pArc2.y}`,
        `A ${clampedCorner} ${clampedCorner} 0 0 1 ${pTan2.x} ${pTan2.y}`,
        'Z',
    ].join(' ');
};

const PieChart = ({ data = PIE_DATA, size = 206, startOffset = 24, padAngle = 0.4, cornerRadius = 7.5 }) => {
    const shadowPad = 22;
    const svgSize = size + shadowPad * 2;
    const cx = svgSize / 2;
    const cy = svgSize / 2 - 2;
    const radius = size / 2;

    let cursor = startOffset;
    const slices = data.map((item) => {
        const sweep = (item.percentage / 100) * 360;
        const startAngle = cursor + padAngle / 2;
        const endAngle = cursor + sweep - padAngle / 2;
        cursor += sweep;
        return {
            ...item,
            path: createRoundedPieSlicePath(cx, cy, radius, startAngle, endAngle, cornerRadius),
        };
    });

    return (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={svgSize} height={svgSize} viewBox={`0 0 ${svgSize} ${svgSize}`}>
                <Defs>
                    <RadialGradient id="pieDropShadow" cx="50%" cy="50%" r="50%">
                        <Stop offset="0%" stopColor="#000000" stopOpacity="0.24" />
                        <Stop offset="72%" stopColor="#000000" stopOpacity="0.16" />
                        <Stop offset="88%" stopColor="#000000" stopOpacity="0.05" />
                        <Stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </RadialGradient>
                </Defs>

                <Circle cx={cx - 1} cy={cy + 6} r={radius + 11} fill="url(#pieDropShadow)" />

                <G transform="translate(-1, 4)" opacity={0.07}>
                    {slices.map((slice) => (
                        <Path key={`${slice.label}-shadow-lg`} d={slice.path} fill="#000000" />
                    ))}
                </G>

                <G transform="translate(-1, 2)" opacity={0.12}>
                    {slices.map((slice) => (
                        <Path key={`${slice.label}-shadow-sm`} d={slice.path} fill="#000000" />
                    ))}
                </G>

                {slices.map((slice) => (
                    <Path key={slice.label} d={slice.path} fill={slice.color} />
                ))}
            </Svg>
        </View>
    );
};

const CircularProgress = ({
    percentage = 85,
    size = 58,
    strokeWidth = 9,
    trackColor = '#FFFFFF',
    trackOpacity = 0.18,
    progressColor = '#FFFFFF',
}) => {
    const clamped = Math.max(0, Math.min(100, percentage));
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - clamped / 100);
    const center = size / 2;

    return (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke={trackColor}
                    strokeOpacity={trackOpacity}
                    strokeWidth={strokeWidth}
                    fill="none"
                />
                {clamped > 0 && (
                    <Circle
                        cx={center}
                        cy={center}
                        r={radius}
                        stroke={progressColor}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        fill="none"
                        rotation={-82}
                        originX={center}
                        originY={center}
                    />
                )}
            </Svg>
            <View className="absolute inset-0 items-center justify-center">
                <Text className="text-white text-[12px] font-inter-medium">{clamped}%</Text>
            </View>
        </View>
    );
};

const Statistics = () => {
    // Basic paths for the 3-slice pie chart
    // A production app would likely use a chart library, but we can draw static paths
    // for this specific visual requirement since it's static in the design
    return (
        <SafeAreaView className="flex-1 bg-[#F5F5F5]">
            <View className="flex-1">
                {/* Header */}
                <View className="flex-row items-center justify-between px-[5%] mt-4 mb-6">
                    <TouchableOpacity
                        className="w-10 h-10 rounded-full border border-gray-200 items-center justify-center bg-white"
                        onPress={() => router.back()}
                    >
                        <Entypo name="chevron-small-left" size={24} color="#141414" />
                    </TouchableOpacity>

                    <Text className="text-[24px] font-[500] text-center text-[#000] leading-tight">Statistics</Text>

                    <TouchableOpacity className="w-10 h-10 items-center justify-center">
                        <Entypo name="dots-three-horizontal" size={20} color="#141414" />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
                    {/* Top Balance Section */}
                    <View className="items-center mb-6">
                        <View className="bg-white border border-gray-100 rounded-full px-4 py-1.5 mb-2 shadow-sm">
                            <Text className="text-[12px] font-[500] font-inter text-[#333]">Cashflow Activity</Text>
                        </View>

                        <View className="flex-row items-start justify-center">
                            <Text className="text-[20px] font-familjen-semibold text-[#141414] mt-2 mr-1">₦</Text>
                            <Text className="text-[44px] font-familjen-semibold text-[#141414]">920,832.<Text className="text-[30px]">45</Text></Text>
                            <View className="bg-[#DCFCE7] px-2 py-1 rounded-md ml-2 mt-4">
                                <Text className="text-[10px] text-[#016630] font-bold">Active</Text>
                            </View>
                        </View>
                    </View>

                    {/* Custom Pie Chart Area */}
                    <View className="items-center justify-center my-6 relative h-[250px] w-[90%] mx-auto">
                        <PieChart />

                        {/* Labels positioned precisely around the chart */}
                        <View className="absolute left-[4%] top-[60%]">
                            <Text className="text-[24px] font-familjen text-[#141414]">65%</Text>
                            <Text className="text-[14px] font-inter text-[#636A67] w-[80px]">Daily essentials</Text>
                        </View>

                        <View className="absolute right-[4%] bottom-[10%] items-start">
                            <Text className="text-[24px] font-familjen text-[#141414]">20%</Text>
                            <Text className="text-[14px] font-inter text-[#636A67]">Electricity</Text>
                        </View>

                        <View className="absolute right-[6%] top-[5%] items-start">
                            <Text className="text-[24px] font-familjen text-[#141414]">15%</Text>
                            <Text className="text-[14px] font-inter text-[#636A67]">Others</Text>
                        </View>
                    </View>

                    {/* Congratulations Banner */}
                    <View className="mx-[5%] bg-white rounded-2xl px-4 py-6 flex-row items-center mb-6 border border-gray-100">
                        <View className="w-10 h-10 items-center justify-center mr-3">
                            {/* Award badge using vector icons stacked */}
                            <View className="items-center justify-center relative">
                                <Medal width={30} height={30} />
                            </View>
                        </View>
                        <View className="flex-1 text-wrap pr-2">
                            <Text className="text-[16px] font-familjen-semibold text-[#141414] mb-1">Congratulations!</Text>
                            <Text className="text-[11px] text-[#636A67] font-inter-medium">You managed to save 1.2% on your expenses from last month</Text>
                        </View>
                    </View>

                    {/* Summary Cards Grid */}
                    <View className="px-[5%] flex-row flex-wrap justify-between">
                        {/* Total Income */}
                        <View className="w-[48%] bg-white rounded-3xl p-5 mb-4 border border-gray-100 h-[140px] justify-between">
                            <View className="flex-row justify-between items-start">
                                <Text className="text-[14px] font-familjen-semibold text-[#141414] w-[60%]">Total{'\n'}Income</Text>
                                <View className="w-8 h-8 rounded-full border border-gray-200 items-center justify-center bg-transparent">
                                    <Feather name="arrow-up-right" size={16} color="#141414" />
                                </View>
                            </View>
                            <View className="flex-row justify-between items-end w-full">
                                <View className="flex-row items-start">
                                    <Text className="text-[12px] font-familjen-medium text-[#141414] mt-1 mr-0.5">₦</Text>
                                    <Text className="text-[24px] font-familjen-medium text-[#141414]">41,321</Text>
                                </View>
                                <View className="bg-[#00C853] px-2 py-1 rounded-full">
                                    <Text className="text-white text-[10px] font-inter">+2%</Text>
                                </View>
                            </View>
                        </View>

                        {/* Total Expense */}
                        <View className="w-[48%] bg-white rounded-3xl p-5 mb-4 border border-gray-100 h-[140px] justify-between">
                            <View className="flex-row justify-between items-start">
                                <Text className="text-[14px] font-familjen-semibold text-[#141414] w-[60%]">Total{'\n'}Expense</Text>
                                <View className="w-8 h-8 rounded-full border border-gray-200 items-center justify-center bg-transparent">
                                    <Feather name="arrow-up-right" size={16} color="#141414" />
                                </View>
                            </View>
                            <View className="flex-row justify-between items-end w-full">
                                <View className="flex-row items-start">
                                    <Text className="text-[12px] font-familjen-medium text-[#141414] mt-1 mr-0.5">₦</Text>
                                    <Text className="text-[24px] font-familjen-medium text-[#141414]">43,111</Text>
                                </View>
                                <View className="bg-[#FF3B30] px-2 py-1 rounded-full">
                                    <Text className="text-white text-[10px] font-inter">-1.5%</Text>
                                </View>
                            </View>
                        </View>

                        {/* Thrift plan Status */}
                        <View className="w-[48%] bg-[#1A0B2E] rounded-3xl p-4 mb-4 h-[140px] justify-between">
                            <Text className="text-[14px] font-familjen-semibold text-white">Thrift plan Status</Text>
                            <View className="flex-row items-center w-full justify-between">
                                {/* Circular Progress */}
                                <CircularProgress percentage={85} />
                                <View className="flex-1 ml-3">
                                    <Text className="text-[12px] text-white font-inter-medium mb-2">Great!</Text>
                                    <Text className="text-[11px] text-[#FFF] mt-0.5 font-inter-medium">Your Thrift is on track</Text>
                                </View>
                            </View>
                        </View>

                        {/* Saved Beneficiaries */}
                        <View className="w-[48%] bg-white rounded-3xl p-5 mb-4 border border-gray-100 h-[140px] justify-between">
                            <View className="flex-row justify-between items-start">
                                <Text className="text-[13px] font-[600] text-[#141414] w-[60%] leading-tight">Saved{'\n'}Beneficiaries</Text>
                                <View className="w-8 h-8 rounded-full border border-gray-200 items-center justify-center bg-transparent mt-[-4px] mr-[-4px]">
                                    <Feather name="arrow-up-right" size={16} color="#141414" />
                                </View>
                            </View>

                            {/* Beneficiary Avatars Stack */}
                            <View className="flex-row justify-between mt-4">
                                <View className="w-12 h-12 rounded-full bg-pink-200 border-2 border-white items-center justify-center relative z-30">
                                    <Text className="text-[14px]">👩🏻</Text>
                                    <View className="absolute bottom-0 right-0 w-[14px] h-[14px] bg-[#1d59d1] rounded-full border border-white items-center justify-center">
                                        <Text className="text-white text-[8px] font-bold">P</Text>
                                    </View>
                                </View>
                                <View className="w-12 h-12 rounded-full bg-blue-200 border-2 border-white items-center justify-center relative -ml-3 z-20">
                                    <Text className="text-[14px]">🧑🏼‍🦱</Text>
                                    <View className="absolute bottom-0 right-0 w-[14px] h-[14px] bg-[#00C853] rounded-full border border-white items-center justify-center">
                                        <Text className="text-white text-[8px] font-bold">7</Text>
                                    </View>
                                </View>
                                <View className="w-12 h-12 rounded-full bg-purple-200 border-2 border-white items-center justify-center relative -ml-3 z-10">
                                    <Text className="text-[14px]">👩🏽‍🦰</Text>
                                    <View className="absolute bottom-0 right-0 w-[14px] h-[14px] bg-[#0096FF] rounded-full border border-white items-center justify-center">
                                        <Text className="text-white text-[8px] font-bold">P</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

export default Statistics;
