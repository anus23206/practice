import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
type UserCardProps={
    id:string,
    name:string,
    avatar:{uri:string},
    onPress:()=>void
}

const UserCard = ({name, avatar, onPress}:UserCardProps) => {
  return (

    
           <TouchableOpacity onPress={onPress}>
             <View className=" items-center justify-center border-2 border-gray-300 rounded-3xl p-4 mb-6" >
              <Text className="text-2xl font-bold ">{name}</Text>
              <Image source={avatar} className="w-80 h-48"/>
            </View>
           </TouchableOpacity>
        
    
  )
}

export default UserCard