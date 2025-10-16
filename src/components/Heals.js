import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useGame } from '../context/GameContext';
import { format } from 'date-fns';
import { useFont } from '../context/FontContext';

const { width } = Dimensions.get('window');

const Heals = ({ navigation, item }) => {
  const fonts = useFont();
  const { heals } = useGame();
  // console.log('heals', heals)



  return (
    <SafeAreaView style={styles.container}>
     <FlatList
        data={heals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const date = item.date.map(vac => vac.date)
          return(
          <TouchableOpacity 
            onPress={() => navigation.navigate('Category', { item: item })}
            style={styles.category}
            key={item.id}>
            <Text style={[styles.title, {fontFamily: fonts.regular}]}>{item.icon}{item.title}</Text>
            <View style={styles.wrapperDate}>
              <Text style={[styles.textDate, {fontFamily: fonts.regular}]}>Last: {date[date.length - 1]} - </Text>
              <Text style={[styles.textDate, {fontFamily: fonts.regular, color: '#FFFDE740'}]}>Next: {date[1]}</Text>
            </View>
          </TouchableOpacity>
          )
        }}
        contentContainerStyle={styles.categoryContainer}
      />

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16433C',
  },
  listContent: {
    paddingHorizontal: 0, 
  },
  category: {
    backgroundColor: '#076251',
    borderRadius: 32,
    width: 375,
    justifyContent: 'center',
    padding: 20,
    marginVertical: 8,
  },
  title: {
    color: '#FFFDE7',
    fontSize: 20,
  },
  wrapperDate: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  textDate: {
    fontSize: 13,
    color: '#FFFDE7'
  }
});

export default Heals;
