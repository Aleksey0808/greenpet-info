import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { format, parse } from 'date-fns';
import { useGame } from '../context/GameContext';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { useFont } from '../context/FontContext';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const TravelCard = ({ item, onDelete }) => {
  const fonts = useFont();
  const { deleteTrip, settings } = useGame();

  const currentCurrency = (type) => {
    switch (type.currency?.toLowerCase()) {
      case 'usd':
        return <FontAwesome name="usd" size={20} color="#4b5157" />;
      case 'eur':
        return <AntDesign name="euro" size={20} color="#4b5157" />;
      case 'gbp':
        return <FontAwesome name="gbp" size={20} color="#4b5157" />;
      case 'uah':
        return <MaterialCommunityIcons name="currency-uah" size={20} color="#4b5157" />;
      case 'jpy':
        return <FontAwesome name="jpy" size={20} color="#4b5157" />;
    }
  };


  let formattedDate = item.date;
  try {
    const parsedDate = parse(item.date, "yyyy-MM-dd", new Date());
    formattedDate = format(parsedDate, "MMM dd, yyyy");
  } catch {
    formattedDate = item.date;
  }

  const getTransportIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'car':
        return <FontAwesome5 name="car" size={22} color="#22f623" />;
      case 'plane':
        return <FontAwesome5 name="plane" size={22} color="#22f623" />;
      case 'train':
        return <FontAwesome5 name="train" size={22} color="#22f623" />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.iconBox}>{getTransportIcon(item.transport)}</View>
        <View style={styles.info}>
          <Text style={[styles.destination, {fontFamily: fonts.regular}]}>{item.destination || 'Unknown'}</Text>
          <Text style={[styles.date, {fontFamily: fonts.regular}]}>{formattedDate}</Text>
          {item.start && item.end ? (
            <Text style={[styles.time, {fontFamily: fonts.regular}]}>
              {item.start} - {item.end}
            </Text>
          ) : null}
          <Text style={[styles.details, {fontFamily: fonts.regular}]}>
            {item.distance ? `${item.distance} km` : 'No distance'} • {item.days} day(s)
          </Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        <View style={styles.currency}>
          {currentCurrency(settings)}
          <Text style={[styles.expenses, {fontFamily: fonts.regular}]}>{item.expenses || 0}</Text>
          </View>
        <TouchableOpacity onPress={() => onDelete?.(item.id)}>
          <MaterialIcons name="delete-outline" size={28} color="#ff4d4d" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
    backgroundColor: '#44ba44ff',
    borderRadius: 22,
    marginVertical: 6,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    gap: 16,
  },
  iconBox: {
    backgroundColor: '#1a1a1a',
    padding: 10,
    borderRadius: 16,
  },
  info: {
    flexDirection: 'column',
    gap: 2,
  },
  destination: {
    color: '#4b5157',
    fontSize: 20,
    fontWeight: '600',
  },
  date: {
    color: '#000',
    fontSize: 16,
  },
  details: {
    color: '#000',
    fontSize: 13,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: 10,
  },
  currency: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expenses: {
    color: '#4b5157',
    fontWeight: '700',
    fontSize: 18,
  },
});

export default TravelCard;
