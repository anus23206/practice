import { dummyData } from '@/lib/dummyData';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, Linking, Pressable, Text, View } from 'react-native';

const Details = () => {
    const { id } = useLocalSearchParams();
    const user = dummyData.find((n) => n.id === id);


    return (
   <View className="flex-1 justify-center items-center bg-[#e9e3e3ff] p-4">
      {/* Card */}
      <View className="bg-white w-11/12 p-6 rounded-3xl shadow-lg border border-gray-200 items-center">
        {/* Avatar */}
        <Image
          source={user?.avatar}
          className="w-40 h-40 rounded-full mb-4"
        />

        {/* Name */}
        <Text className="text-2xl font-bold text-gray-900 mb-4">
          {user?.name}
        </Text>

        {/* Info Fields */}
        <View className="space-y-3 w-full px-2">
          <Text className="text-lg text-gray-700">
            <Text className="font-bold">Age: </Text>{user?.age}
          </Text>
          <Text className="text-lg text-gray-700">
            <Text className="font-bold">Email: </Text>{user?.email}
          </Text>
          <Text className="text-lg text-gray-700">
            <Text className="font-bold">Phone: </Text>{user?.phone}
          </Text>
          <Text className="text-lg text-gray-700">
            <Text className="font-bold">City: </Text>{user?.city}
          </Text>
        </View>
      </View>

       <View className='flex-row gap-4 mt-4'>
        <Pressable
        className='bg-blue-500 px-4 py-2 rounded-xl' 
        onPress={()=>Linking.openURL(`mailto:${user?.email}`)}>
          <Text className='font-bold text-white'>Email</Text>
          
        </Pressable>
         <Pressable 
         className='bg-green-700 px-4 py-2 rounded-xl' 
         onPress={()=>Linking.openURL(`tel:${user?.phone}`)}>
          <Text className='font-bold text-white'>Call</Text>
          
        </Pressable>
      </View>
     
    </View>
    )
}

export default Details