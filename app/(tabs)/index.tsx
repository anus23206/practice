import UserCard from "@/components/UserCard";
import { dummyData, User } from "@/lib/dummyData";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


 
export default function App() {
  const [search, setSearch]=useState('');
  const router=useRouter();

  const filterData= dummyData.filter(item=>item.name.toLowerCase().includes(search.toLowerCase())||
 item.email.toLowerCase().includes(search.toLowerCase()))
   


  
  return (
   <SafeAreaView className="mt-4 p-2">
   <View className="flex-row items-center mb-4 space-x-2 gap-2">
  {/* Search Input */}
  <TextInput
    className="flex-1 bg-white p-3 rounded-2xl shadow-md"
    placeholder="Search by name..."
    value={search}
    onChangeText={setSearch}
  />

  {/* Reset Button */}
 <TouchableOpacity
  style={{ backgroundColor: 'black', padding: 12, borderRadius: 16 }}
  onPress={() => setSearch('')}
>
  <Text style={{ color: 'white', fontWeight: 'bold' }}>Reset</Text>
</TouchableOpacity>

</View>
  
    <FlatList<User>
      
     data={filterData}
      keyExtractor={(item)=>item.id}
      renderItem={({item})=>(<UserCard {...item} onPress={()=>router.push(`./details/${item.id}` as const)}/>
        
      )}
       ListHeaderComponent={() => (
    <View className="mb-4 p-4  rounded-3xl " style={{ backgroundColor: "#e9e3e3ff" }}>
      <Text className="text-2xl font-bold text-center text-gray-900">
        People List
      </Text>
    </View>)
       }
       ListEmptyComponent={()=>
        <View className="flex-1 justify-center items-center">
          <Text className="text-xl font-bold" >No people found!</Text>
        </View>}
        showsVerticalScrollIndicator={false}
       
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    />
   </SafeAreaView>
  );
}