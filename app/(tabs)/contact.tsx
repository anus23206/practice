import React from 'react';
import { Image, Linking, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Contact = () => {
  return (
    <SafeAreaView className='bg-white flex-1 p-3'>
      
      {/* Header Image */}
      <View>
        <Image
          source={require("../../assets/images/dummy.jpeg")}
          className="h-60 rounded-xl w-full"
          resizeMode='stretch'
        />
      </View>
       
     <View className='mt-4 mb-2'>
        <Text className='text-2xl font-bold text-gray-900 text-center'>
          Contact Information
        </Text>
      </View>

      {/* Contact Card */}
      <View className='bg-[#e9e3e3ff] mt-4 p-4 rounded-2xl space-y-4'>
        
        {/* Email Row */}
        <TouchableOpacity onPress={()=>Linking.openURL(`mailto:${"muhammadanus009@gmail.com"}`)}>
          <View className='flex-row items-center bg-white p-3 rounded-xl mb-4'>
          <Image 
            source={require('../../assets/images/email.png')} 
            className='h-11 w-11 mr-3'
          />
          <View>
            <Text className='font-bold text-lg'>Email</Text>
            <Text className='text-gray-700'>muhammadanus009@gmail.com</Text>
          </View>
        </View>

        </TouchableOpacity>
        <TouchableOpacity onPress={()=>Linking.openURL(`tel:$(0092 309 2717397)`)}>
          <View className='flex-row items-center bg-white p-3 rounded-xl'>
          <Image 
            source={require('../../assets/images/call.png')} 
            className='h-11 w-11 mr-3'
          />
          <View>
            <Text className='font-bold text-lg'>Phone</Text>
            <Text className='text-gray-700'>0092 309 2717397</Text>
          </View>
        </View>

        </TouchableOpacity>
       
        
      </View>

    </SafeAreaView>
  );
}

export default Contact;
