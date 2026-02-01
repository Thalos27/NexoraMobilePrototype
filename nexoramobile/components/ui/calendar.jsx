import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Calendar as RNCalendar } from 'react-native-calendars';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

const Calendar = ({ 
  onDateSelect, 
  selectedDate, 
  showOutsideDays = true, 
  ...props 
}) => {
  return (
    <View style={styles.container}>
      <RNCalendar
        // Mapping props from the original web component
        hideExtraDays={!showOutsideDays}
        
        // Theme styling to match shadcn/ui "look and feel"
        theme={{
          backgroundColor: '#ffffff',
          calendarBackground: '#ffffff',
          textSectionTitleColor: '#64748b', // muted-foreground
          selectedDayBackgroundColor: '#0f172a', // primary
          selectedDayTextColor: '#ffffff',
          todayTextColor: '#0f172a',
          dayTextColor: '#27272a',
          textDisabledColor: '#cbd5e1',
          dotColor: '#0f172a',
          monthTextColor: '#0f172a',
          textDayFontWeight: '400',
          textMonthFontWeight: '600',
          textDayHeaderFontWeight: '400',
          textDayFontSize: 14,
          textMonthFontSize: 16,
          textDayHeaderFontSize: 12,
        }}
        
        // Customizing arrows using lucide-react-native
        renderArrow={(direction) => (
          direction === 'left' ? 
          <ChevronLeft size={18} color="#64748b" /> : 
          <ChevronRight size={18} color="#64748b" />
        )}

        // Interaction logic
        onDayPress={(day) => {
          if (onDateSelect) onDateSelect(day.dateString);
        }}

        // Marks the selected day with shadcn/ui primary color
        markedDates={{
          [selectedDate]: { 
            selected: true, 
            disableTouchEvent: true,
            selectedColor: '#0f172a' 
          }
        }}
        
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0', // border color
    // Add a slight shadow for elevation (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    // Elevation for Android
    elevation: 2,
  },
});

export default Calendar;