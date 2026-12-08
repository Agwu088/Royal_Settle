import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const ActiveLoanCard = ({
    balance = '₦250,000', originalLoan = '₦500,000', status = 'Outstanding', paidInstallments = 3,
    totalInstallments = 6, nextPaymentAmount = '₦150,500', nextPaymentDueText = 'in 12 days (Nov 28)',
    onRepayPress = () => { }
}) => {

    const progressPercentage = Math.round(
        (paidInstallments / totalInstallments) * 100
    );

    return (
        <View className="bg-white rounded-[28px] border border-gray-200 p-5 w-full">
            {/* Top Section: Balance & Status Badge */}
            <View className="flex-row justify-between items-start">
                <View>
                    <Text className="text-[#636A67A6] font-familjen font-[12px]">
                        Active loan balance:
                    </Text>
                    <Text className="text-[#141414] text-[16px] font-familjen-semibold mt-1">
                        {balance}
                    </Text>
                    <Text className="text-[#636A67A6] font-familjen font-[12px] mt-1">
                        Original loan:{' '}
                        <Text className="text-[#636A67] font-familjen font-[12px]">{originalLoan}</Text>
                    </Text>
                </View>

                <View className="bg-[#F7D47240] px-4 py-2 rounded-2xl mt-2">
                    <Text className="text-[#B99E50] text-[13px] font-familjen">{status}</Text>
                </View>
            </View>

            {/* Middle Section: Installments & Progress Bar */}
            <View className="mt-6">
                <View className="flex-row justify-between items-center mb-2.5">
                    <Text className="text-gray-600 text-[11px] font-inter-medium">
                        {paidInstallments} of {totalInstallments} installments paid
                    </Text>
                    <Text className="text-[#2A0D45] text-[13px] font-familjen-bold">
                        {progressPercentage}% repaid
                    </Text>
                </View>

                {/* Progress Bar */}
                <View className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <View
                        className="h-full bg-[#230B42] rounded-full"
                        style={{ width: `${progressPercentage}%` }}
                    />
                </View>
            </View>

            {/* Divider */}
            <View className="h-[1px] bg-gray-100 mt-5 mb-3" />

            {/* Bottom Section: Next Payment & CTA Button */}
            <View className="flex-row justify-between items-center">
                <View className="flex-1 pr-2">
                    <Text className="text-[#636A67A6] font-familjen font-[12px]">
                        Next Payment:
                    </Text>
                    <Text className="text-sm mt-1">
                        <Text className="text-[#18181B] font-familjen-bold text-[13px]">
                            {nextPaymentAmount}{' '}
                        </Text>
                        <Text className="text-[#636A67A6] font-familjen font-[12px]">{nextPaymentDueText}</Text>
                    </Text>
                </View>

                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={onRepayPress}
                    className="bg-[#230B42] px-6 py-3.5 rounded-full"
                >
                    <Text className="text-white text-[12px] font-familjen-medium">Repay Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default ActiveLoanCard;