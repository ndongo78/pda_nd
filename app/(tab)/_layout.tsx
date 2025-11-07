import { View, Text } from 'react-native'
import React from 'react'
import { Stack, Tabs } from 'expo-router'
import { AlarmCheckIcon, BanknoteIcon, Clock, Coffee, DollarSign, Home, Users } from 'lucide-react-native'

const TabRoot = () => {
  return (
    <Tabs
        screenOptions={{
            tabBarActiveTintColor: '#7e22ce',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {paddingBottom:2, height:80, paddingTop: 2,
                backgroundColor: '#ffffff',
                borderTopWidth: 0
            },
        }}
    >
      <Tabs.Screen 
      name='index' 
      options={{
        headerShown:false,
        tabBarLabel:'Accueil',
        tabBarIcon: ({color}: {color:string})=><Home size={28} color={color} />
        }}/>
        <Tabs.Screen 
        name='pointage' options={{
            headerShown:false,
            tabBarLabel:'Pointage',
          tabBarIcon: ({color}: {color:string})=><Clock size={28} color={color} />
        }}/>
        <Tabs.Screen name='employes' options={{
          headerShown:false,
          tabBarLabel:'Employés',
          tabBarIcon: ({color}: {color:string})=><Users size={28} color={color} />
        }}/>
        <Tabs.Screen name='depenses' options={{
          headerShown:false,
          tabBarLabel:'Dépenses',
          tabBarIcon: ({color}: {color:string})=><DollarSign size={28} color={color} />
        }}/>
        <Tabs.Screen name='comptable' options={{
          headerShown:false,
          tabBarLabel:'Comptable',  
          tabBarIcon: ({color}: {color:string})=><BanknoteIcon size={28} color={color} />
        }}/>
    </Tabs>
  )
}

export default TabRoot