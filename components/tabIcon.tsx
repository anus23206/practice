import React from 'react'
import { Image } from 'react-native'
type tabIconProps={
    focused:boolean,
    uri:any
}

const TabIcon = ({focused, uri }:tabIconProps) => {
  return (
    <Image source={uri} className={`w-7 h-7 ${focused?"opacity-100":"opacity-40"}`}/>
  )
}

export default TabIcon