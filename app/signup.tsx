import { account } from '@/lib/appwrite';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Signup = () => {
    const [email, setEmail]=useState('');
    const [password, setPassword]=useState('');
    const[name, setName]=useState('');
   const router=useRouter();
    
   const handleSignUp = async()=> {
    try { await account.create(Date.now().toString(),email, password, name)
      Alert.alert("Account successfully created! Please Log In.")
      router.replace('./login');
    
   }
   catch(err){
    console.log(err);
    Alert.alert('Sign Up failed! Try again')
   }
   
  }
  return (
    <SafeAreaView className='p-5'>
      <View>

      <Text className='font-bold text-2xl text-center'>Signup</Text>
      <View className='mt-2 py-5 '>
        <Text className='mb-2 text-xl'>Full Name:</Text>
        <TextInput 
        className='border rounded-xl mb-4 '
      placeholder='Your full name..'
      value={name}
      onChangeText={setName}/>
      <Text className='mb-2 text-xl'>Email:</Text>
      <TextInput
      className='border rounded-xl mb-4'
      placeholder='Enter email address..'
      onChangeText={setEmail}
      value={email}
      />
      <Text className='mb-2 text-xl'>Password:</Text>
      <TextInput
      className='border rounded-xl mb-4'
      placeholder='Enter password'
      onChangeText={setPassword}
      value={password}
      />
      <Pressable  className='bg-gray-400 rounded-xl p-4' onPress={handleSignUp}><Text className=' font-bold text-center text-white text-xl'>Sign up</Text></Pressable>
      </View>
      


      <View>
        <Text>Already have an account?</Text>
        <Pressable
        className='mt-5'
         onPress={()=>router.push("./login")}>
            <Text  className='text-xl text-blue-500'>Log In</Text>
            </Pressable>
      </View>
       
    </View>
    </SafeAreaView>
    

  
  )
}

export default Signup