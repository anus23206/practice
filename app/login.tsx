import { account } from '@/lib/appwrite';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const login = () => {
    const [email, setEmail]=useState('');
    const [password, setPassword]=useState('');
   const router=useRouter();
 
   const handleLogIn=async ()=> {
    try {
      await account.createEmailPasswordSession(email,password);
      router.replace("/(tabs)")

    }
    catch(err){
      console.log(err);
      Alert.alert('Log in failed! Please place correct email and password.')
    }
   }
  return (
    <SafeAreaView className='p-5'>
        <View >
      <Text className='font-bold text-2xl text-center'>login</Text>
      <View className='mt-2 py-5 '>
        <Text className='mb-2 text-xl'>Email:</Text>
         <TextInput
      placeholder='Enter your email address..'
      onChangeText={setEmail}
      value={email}
      className='border rounded-xl mb-4 '
      />
      <Text className='mb-2 text-xl'>Password:</Text>
      <TextInput
      placeholder='Enter your password..'
      onChangeText={setPassword}
      value={password}
      className='border rounded-xl mb-4'
      />
      <Pressable className='bg-gray-400 rounded-xl p-4' onPress={handleLogIn}><Text className=' font-bold text-center text-white text-xl'>Log In</Text></Pressable>
      </View>
     


      <View>
        <Text>Dont have an account?</Text>
        <Pressable onPress={()=>router.push("/signup")}
          className='mt-5'>
            <Text className='text-xl text-blue-500'>Sign Up</Text>
            </Pressable>
      </View>
      
       
    </View>
    </SafeAreaView>

  
  )
}

export default login