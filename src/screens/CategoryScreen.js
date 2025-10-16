import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const CategoryScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { heals } = useGame();
  const { item } = route.params; 

  const selectedCategory = heals.find((h) => h.title === item.title);
  // console.log('selectedCategory', selectedCategory.date)

  const records = selectedCategory?.date?.filter((el) => el.id) || [];

  return (
    <SafeAreaView style={styles.container}>
      <Header
        navigation={navigation}
        tape={true}
      />
      <View style={styles.containerTop}>
        <View style={styles.wrapperTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/category/back.png')} />
          </TouchableOpacity>
          <Text style={styles.icon}>{item.icon}</Text>
          <Text style={[styles.title, { fontFamily: fonts.medium }]}>{item.title}</Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('AddHeals', { title: item.title })}
        >
          <Image source={require('../../assets/category/add.png')} />
        </TouchableOpacity>
      </View>

      {records.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { fontFamily: fonts.regular }]}>
            No records yet. Tap + to add one.
          </Text>
        </View>
      ) : (
        <FlatList
          data={records}
          keyExtractor={(record, index) => `${record.id}-${index}`} 
          renderItem={({ item: record }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate('Info', { item: record })}
              style={styles.card}>
              <View style={styles.cardRow}>
                <Text style={[styles.value, { fontFamily: fonts.regular }]}>
                  {record.date || '-'}
                </Text>
                <View style={{borderColor: '#D3F7CC40', borderWidth: 1, marginertical: 10}}></View>
                <Text style={[styles.label, { fontFamily: fonts.medium }]}>Vaccine: {record.vaccine || '-'}</Text>
              </View>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16433C',
    paddingHorizontal: 20,
  },
  containerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wrapperTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    fontSize: 22,
  },
  title: {
    color: '#FFFDE7',
    fontSize: 24,
  },
  listContent: {
    paddingVertical: 20,
  },
  card: {
    backgroundColor: '#076251',
    borderRadius: 32,
    padding: 16,
    marginBottom: 12,
  },
  cardRow: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    marginTop: 4,
  },
  value: {
    color: '#FFFDE7',
    fontSize: 16,
    marginBottom: 4
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#B2DF28',
    fontSize: 18,
    marginTop: 20,
  },
});

export default CategoryScreen;
