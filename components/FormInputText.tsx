import React from 'react'
import { Text, TextInput } from 'react-native'
import type { KeyboardTypeOptions } from 'react-native'

type Props = {
  label?: string
  value?: string
  onChangeText?: (text: string) => void
  placeholder?: string
  keyboardType?: KeyboardTypeOptions
  secureTextEntry?: boolean
  className?: string
}

const FormInputText = ({
    label = '',
    value = '',
    onChangeText = () => {},
    placeholder = '',
    keyboardType = 'default',
    secureTextEntry = false,
    className = '',
}: Props) => {
  return (
   <>
           <Text className="text-gray-700 mb-1">{label} :</Text>
           <TextInput
             value={value}
             onChangeText={onChangeText}
             placeholder={placeholder}
             keyboardType={keyboardType}
             secureTextEntry={secureTextEntry}
             className={`border border-gray-300 rounded-lg px-3 py-2 mb-4 ${className}`}
           />
   </>
  )
}

export default FormInputText