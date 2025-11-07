import { View, Text, Alert } from 'react-native'
import React from 'react'
import DateTimePicker  from '@react-native-community/datetimepicker'

const FormDateInput = () => {
  return (
    <DateTimePicker
      value={new Date()}
      mode="date"
      display="default"
      is24Hour={true}
      onMagicTap={() => Alert.alert('Date sélectionnée')}
        style={{ width: 300, height: 40 }}
        onTouchCancel={() => console.log('Date picker closed')}
        onChange={(event, selectedDate) => {
          const currentDate = selectedDate || new Date();
          console.log('Date sélectionnée :', currentDate);
        }}
    />
  )
}

export default FormDateInput