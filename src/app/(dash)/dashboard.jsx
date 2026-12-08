import { View, Text, FlatList, Image, TouchableOpacity, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { getAllAjo } from '@/store/slices/ajoSlice';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import Bell from "@/assets/images/notification.svg";
import Add from "@/assets/images/add.svg";
import Minus from "@/assets/images/minus.svg";
import People from "@/assets/images/people.svg";
import Logo from "@/assets/images/slogo.svg";
import Group from "@/assets/images/group.svg";
import Pie from "@/assets/images/pie.svg";
import Arrow from "@/assets/images/arrow.svg";
import Transactions from '@/components/Transactions';
import Profile from "@/assets/images/profile.svg";
import WallAccess from '@/components/WallAccess';
import ActiveLoanCard from '@/components/loan/ActiveLoanCard';
import { useState } from 'react';

const Dashboard = () => {
    const [isLoan, setIsLoan] = useState(true);
    const router = useRouter();
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    // let firstName;
    // if (user) firstName = user?.responseBody?.userDetails.fullName.split(" ")[0];

    const getAll = () => {
        dispatch(getAllAjo)
            .then((res) => {
                if (res?.payload?.requestSuccessful === true) {
                    SecureStore.setItemAsync('accessToken', res?.payload?.responseBody.accessToken);
                    SecureStore.setItemAsync('refreshToken', res?.payload?.responseBody.refreshToken);
                    router.replace("/dashboard")
                } else if (res?.meta?.requestStatus === 'rejected') {
                    throw new Error(res?.payload?.responseMessage || "Login failed");
                } else {
                    throw new Error("Login failed");
                };
            }).catch((err) => {
                Toast.show({
                    type: 'error',
                    text1: err.message,
                });
            })
    }

    const data = [
        {
            id: 1,
            title: "Buy Groceries",
            description: "Money Out",
            amount: "-₦203",
            time: "11/12/26 08:32",
            icon: "shopping-cart",
            color: "#FF9900"
        },
        {
            id: 2,
            title: "Receive Transfer",
            description: "Money In",
            amount: "+₦1,434",
            time: "11/12/26 08:30",
            icon: "money",
            color: "#ADD8E6"
        },
        {
            id: 3,
            title: "Netflix 1 Month",
            description: "Money Out",
            amount: "-₦203",
            time: "11/12/26 07:00",
            icon: "amazon",
            color: "#E50914"
        },
        {
            id: 4,
            title: "Buy Groceries",
            description: "Money Out",
            amount: "-₦203",
            time: "11/12/26 08:32",
            icon: "shopping-cart",
            color: "#FF9900"
        },
        {
            id: 5,
            title: "Receive Transfer",
            description: "Money In",
            amount: "+₦1,434",
            time: "11/12/26 08:30",
            icon: "money",
            color: "#ADD8E6"
        },
        {
            id: 6,
            title: "Music Box",
            description: "Money Out",
            amount: "-₦203",
            time: "11/12/26 07:00",
            icon: "soundcloud",
            color: "#E50914"
        },
        {
            id: 7,
            title: "XBOX One",
            description: "Money Out",
            amount: "-₦203",
            time: "11/12/26 07:00",
            icon: "gamepad",
            color: "#E50914"
        }
    ]

    const renderHeader = () => (
        <View className="px-[3%]">
            <View className="flex-row items-center justify-between mt-[3%] pb-[2%] border-b border-[#ECECEC]">
                <Pressable className="flex-row items-center justify-between gap-3">
                    <Profile width={50} height={50} />
                    <Text className="text-[20px] font-inter-medium text-[#000]">Hi, { }</Text>
                </Pressable>
                <TouchableOpacity onPress={() => router.push('pages/notification/Notification')} className="bg-[#F4F4FB] border-2 border-[#ECECEC] p-[3%] rounded-[50px]">
                    <View className="bg-red-500 rounded-full w-5 h-5 flex items-center justify-center absolute -top-2 right-0">
                        <Text className="text-[10px] text-white font-inter-medium">6</Text>
                    </View>
                    <Bell width={30} height={30} />
                </TouchableOpacity>
            </View>
            {/* <View className="flex-row justify-between items-center bg-[#240046] p-5 rounded-[20px]">
                <View className="flex-row items-center gap-3">
                    <View className="bg-[#FFF] p-2 rounded-[50px]">
                        <MaterialCommunityIcons name="medal" size={24} color="#240046" />
                    </View>
                    <View className="">
                        <Text className="text-[15px] font-[500] font-inter text-[#FFF]">Upgrade to KYC tier 2</Text>
                        <Text className="text-[11px] font-[500] font-inter text-[#FFF]">Complete to unlock more features</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={() => router.push('/kycLevel')} className="flex-row justify-center items-center gap-3 bg-[#DFE2FF] px-[5%] h-10 rounded-[50px]">
                    <Text className="text-[12px] font-[500] font-inter text-[#240046]">Upgrade</Text>
                </TouchableOpacity>
            </View> */}
            <View className="mt-[3%]">
                <WallAccess />
            </View>
            <View className="mt-[3%] flex-row items-top">
                <MaterialCommunityIcons name="currency-ngn" size={35} color="black" />
                <Text className="text-[44px] font-familjen-semibold leading-tight text-[#000] mr-2">120,432.05</Text>
                <Text className="bg-[#DCFCE7] text-[#016630] h-8 text-center w-[15%] rounded-[50] text-[12px] py-2 font-[500] font-inter text-[#000]">Active</Text>
            </View>
            <View className="flex-row justify-between items-center mt-[3%]">
                <View className="flex-row items-center bg-[#ffffff] gap-3 border border-[#ECECEC] w-[48%] p-[3%] rounded-[50px]">
                    <Add width={30} height={30} />
                    <Text className="text-[14px] font-poppins">Fund wallet</Text>
                </View>
                <View className="flex-row items-center bg-[#ffffff] gap-3 border border-[#ECECEC] w-[48%] p-[3%] rounded-[50px]">
                    <Minus width={30} height={30} />
                    <Text className="text-[14px] font-poppins">Withdraw</Text>
                </View>
            </View>
            <View className="mt-[5%]">
                <View className="flex-row justify-between items-center">
                    <View className="flex-row items-center gap-2">
                        <People width={25} height={25} />
                        <Text className="text-[16px] font-familjen-semibold">Community Ajo(s)</Text>
                    </View>
                    <View className="bg-[#FFF] border border-[#ECECEC] p-[3%] rounded-[50px]">
                        <Arrow width={13} height={13} />
                    </View>
                </View>
                <View className="mt-2">
                    <FlatList
                        data={[
                            { id: 1, amount: '165,000', goal: '500,000', cycles: 10, frequency: 'Monthly', slotsLeft: 4, progress: 0.6 },
                            { id: 2, amount: '50,000', goal: '500,000', cycles: 10, frequency: 'Monthly', slotsLeft: 2, progress: 0.4 },
                        ]}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ gap: 16, paddingRight: 20 }}
                        keyExtractor={item => item.id.toString()}
                        renderItem={({ item }) => (
                            <View className="border-2 border-[#ECECEC] bg-white rounded-[30px] p-4 w-[280px]">
                                <View className="flex-row items-center justify-between mb-4">
                                    <View>
                                        <View className="flex-row items-center gap-2 mb-2">
                                            <Text className="text-[14px] text-[#000] font-poppins-medium">₦{item.amount}</Text>
                                            <Entypo name="arrow-right" size={10} color="#000" />
                                            <Text className="text-[14px] font-bold text-[#000] font-poppins-medium">₦{item.goal}</Text>
                                        </View>
                                        <View className="flex-row gap-2">
                                            <Text className="border border-[#ECECEC] rounded-[20px] px-3 py-1 text-[12px] text-[#636A67] font-familjen">{item.cycles} Cycles</Text>
                                            <Text className="border border-[#ECECEC] rounded-[20px] px-3 py-1 text-[12px] text-[#636A67] font-familjen">{item.frequency}</Text>
                                        </View>
                                    </View>
                                    <View className="relative">
                                        <View className="w-10 h-10 rounded-full items-center justify-center">
                                            <Logo width={30} height={30} />
                                        </View>
                                        <View className="absolute bottom-0 right-0 w-3 h-3 bg-[#00C853] rounded-full border-2 border-white" />
                                    </View>
                                </View>

                                <View className="flex-row items-center justify-between mt-2">
                                    <View className="flex-row pl-2">
                                        {[1, 2, 3, 4].map((_, index) => (
                                            <View key={index} className={`w-8 h-8 rounded-full border-2 border-white ${index > 0 ? '-ml-3' : ''} bg-gray-200 overflow-hidden`}>
                                                <Image
                                                    source={{ uri: `https://i.pravatar.cc/100?img=${item.id * 10 + index}` }}
                                                    className="w-full h-full"
                                                />
                                            </View>
                                        ))}
                                        <View className="w-8 h-8 rounded-full border-2 border-white -ml-3 bg-[#F4F4FB] items-center justify-center">
                                            <Text className="text-[10px] text-[#240046] font-bold">+4</Text>
                                        </View>
                                    </View>

                                    <View className="items-end">
                                        <Text className="text-[11px] text-[#636A67] mb-1 font-inter">{item.slotsLeft} more slots</Text>
                                        <TouchableOpacity className="bg-[#F4F4FB] px-4 py-1.5 rounded-[20px] flex-row items-center gap-1">
                                            <Text className="text-[#240046] font-poppins-medium">Join</Text>
                                            <Feather name="arrow-up-right" size={14} color="#240046" />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                <View className="h-2 bg-[#F4F4FB] rounded-full mt-4 overflow-hidden">
                                    <View className="h-full bg-[#240046] rounded-full" style={{ width: `${item.progress * 100}%` }} />
                                </View>
                            </View>
                        )}
                    />
                </View>
                <View className="mt-[5%] gap-3">
                    {/* Private Ajo Section */}
                    <View className="bg-[white] border-2 border-[#ECECEC] rounded-[30px] p-[4%]">
                        <Text className="text-[16px] font-familjen-semibold mb-4">Private Ajo(s)</Text>
                        <View className="flex-row items-center justify-between">
                            <View className="flex-row items-center gap-3">
                                <View className="w-12 h-12 bg-[#B365FE] rounded-full items-center justify-center border border-[#ECECEC]">
                                    <Group width={40} height={40} />
                                </View>
                                <View>
                                    <Text className="text-[16px] text-[#000] font-familjen-semibold">Create or join an Ajo</Text>
                                    <Text className="text-[11px] text-[#666] font-inter-medium">Start or join an Ajo group.</Text>
                                </View>
                            </View>
                            <TouchableOpacity className="bg-[#F2F3FF] px-4 py-3 rounded-[20px] flex-row items-center gap-1">
                                <Text className="text-[#1E125C] font-familjen-medium text-[12px]">Let's go</Text>
                                <Feather name="arrow-up-right" size={14} color="#240046" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Planned Saving Section */}
                    <View className="bg-[white] border-2 border-[#ECECEC] rounded-[30px] p-[4%]">
                        <Text className="text-[16px] font-familjen-semibold mb-4">Planned saving(s)</Text>
                        <View className="flex-row items-center justify-between">
                            <View className="flex-row items-center gap-3">
                                <View className="w-12 h-12 bg-[#F4F4FB] rounded-full items-center justify-center border border-[#ECECEC]">
                                    <Pie width={40} height={40} />
                                </View>
                                <View>
                                    <Text className="text-[14px] text-[#000] font-familjen-semibold">Create a thrift plan</Text>
                                    <Text className="text-[11px] text-[#666] font-inter-medium">Save with a goal at your pace.</Text>
                                </View>
                            </View>
                            <TouchableOpacity className="bg-[#F2F3FF] px-4 py-3 rounded-[20px] flex-row items-center gap-1">
                                <Text className="text-[#1E125C] font-familjen-medium text-[12px]">Let's go</Text>
                                <Feather name="arrow-up-right" size={14} color="#240046" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className="flex-row justify-between items-center">
                        <View className="flex-row items-center gap-2">
                            <People width={30} height={30} />
                            <Text className="text-[16px] font-familjen-semibold">Instant Loan(s)</Text>
                        </View>
                        <Pressable onPress={() => router.push("pages/loan/Loan")} className="bg-[#FFF] border border-[#ECECEC] p-[3%] rounded-[50px]">
                            <Arrow width={13} height={13} />
                        </Pressable>
                    </View>

                    {/* Loan Section */}
                    {isLoan ?
                        (
                            <View>
                                <ActiveLoanCard />
                            </View>
                        )
                        :
                        (
                            <View className="bg-[white] border-2 border-[#ECECEC] rounded-[30px] p-4">
                                <View className="flex-row items-center justify-between">
                                    <View className="flex-row items-center gap-3">
                                        <View className="w-12 h-12 bg-[#F4F4FB] rounded-full items-center justify-center border border-[#ECECEC]">
                                            <Pie width={40} height={40} />
                                        </View>
                                        <View>
                                            <Text className="text-[14px] text-[#000] font-familjen-semibold">Quick credit access</Text>
                                            <Text className="text-[11px] text-[#666] font-inter-medium">Borrow up to N500,000 instantly.</Text>
                                        </View>
                                    </View>
                                    <TouchableOpacity className="bg-[#F2F3FF] px-4 py-3 rounded-[20px] flex-row items-center gap-1">
                                        <Text className="text-[#1E125C] font-familjen-medium text-[12px]">Apply now</Text>
                                        <Feather name="arrow-up-right" size={14} color="#240046" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )

                    }
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1" edges={['top']}>
            <FlatList
                ListHeaderComponent={renderHeader}
                // contentContainerStyle={{ paddingBottom: 65 }}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={
                    <View className="mt-[5%] px-[3%] pt-[10px] bg-white rounded-t-[20px]">
                        <View className="flex-row justify-between items-center mb-5">
                            <View>
                                <Text className="text-[16px] font-familjen-semibold text-[#000]">Today Transaction</Text>
                                <Text className="text-[12px] text-[#666] font-inter-medium mt-2">{data.length} transaction today</Text>
                            </View>
                            <View className="bg-[#FFF] border border-[#ECECEC] p-[4%] rounded-[50px]">
                                <Arrow width={18} height={18} />
                            </View>
                        </View>
                        <View className="mb-[25%]">
                            <Transactions transactions={data} />
                        </View>
                    </View>
                }
            />
        </SafeAreaView>
    )
}

export default Dashboard;