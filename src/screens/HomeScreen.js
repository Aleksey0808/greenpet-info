import React, { useState, useEffect } from 'react';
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
import Profile from '../components/Profile';
import Heals from '../components/Heals';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const { pets } = useGame();
  const [currentScreen, setCurrentScreen] = useState('profile')
  const [selectedPetId, setSelectedPetId] = useState(pets[0]?.id || null);
  const currentPet = pets.find(p => p.id === selectedPetId);
  // console.log('currentPet', currentPet)
 
  return (
    <View style={{flex: 1, padding: 20, backgroundColor: '#16433C',}}>
      <Header
        navigation={navigation}
        onSelectPet={setSelectedPetId}
        selectedPetId={selectedPetId}
      />
    <SafeAreaView style={styles.container}>
      
      {pets.length !== 0 &&
      <View style={styles.selectWrapper}>
        <TouchableOpacity style={styles.selectButton} onPress={() => {
            setCurrentScreen('profile');
          }}>
            <Text style={[styles.selectText, {fontFamily: fonts.medium, color: currentScreen === 'profile' ? '#FFFDE7' : '#FFFDE740'}]}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.selectButton} onPress={() => {
            setCurrentScreen('heals');
          }}>
            <Text style={[styles.selectText, {fontFamily: fonts.medium, color: currentScreen === 'heals' ? '#FFFDE7' : '#FFFDE740'}]}>Heals</Text>
        </TouchableOpacity>
      </View>
        }
      {pets.length === 0 &&
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyTitle, {fontFamily: fonts.medium}]}>Take care of your pet easily ❤️</Text>
        <Image source={require('../../assets/home/emptyImage.png')} />
        <Text style={[styles.emptyText, {fontFamily: fonts.medium}]}>Track health, vaccines, and more — all in one app.</Text>
        <TouchableOpacity style={styles.emptyButton} onPress={() => {
             navigation.navigate('AddPet');
            }}>
              <Image source={require('../../assets/home/emptyButton.png')} />
        </TouchableOpacity>
      </View>
      }
      {currentScreen === 'profile' ?
        <Profile navigation={navigation} pet={currentPet} />
      :
        <Heals navigation={navigation} />
      }
    </SafeAreaView>
  </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center', 
    alignItems: 'center',
    marginTop: -40,
  },
  selectWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    // gap: 20,
    // marginTop: 20,
  },
  selectButton: {
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#076251',
    borderRadius: 32,
    paddingVertical: 10,
    paddingHorizontal: 40,
  },
  selectText: {
    color: '#FFFDE7',
    fontSize: 20,

  },
  emptyContainer: {
    gap: 20,
  },
  emptyTitle: {
    color: '#fff',
    fontSize: 32,
    textAlign: 'center'
  },
  emptyText: {
    color: '#fff',
    fontSize: 24,
    textAlign: 'left'
  },
  emptyButton: {
    alignItems: 'center',
    marginTop: 20,
  },
});

export default HomeScreen;
