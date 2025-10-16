// src/components/Header.js
import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useGame } from '../context/GameContext';

const Header = ({ navigation, onSelectPet, selectedPetId, tape }) => {
  const { pets } = useGame();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.petsContainer}
          bounces={true}
          scrollEnabled={pets.length > 3} 
          decelerationRate="fast"
        >
        {/* <View style={styles.petsContainer}> */}
          {pets.map((pet) => (
            <TouchableOpacity
              disabled={tape}
              key={pet.id}
              onPress={() => onSelectPet(pet.id)}
              style={[
                styles.petAvatarWrapper,
                pet.id === selectedPetId && styles.petAvatarActive
              ]}
            >
              <Image
                source={{ uri: pet.foto }}
                style={styles.petAvatar}
              />
            </TouchableOpacity>
          ))}
        {/* </View> */}
        </ScrollView>
      </View>
      <View style={styles.buttonWrapper}>
        <TouchableOpacity onPress={() => {
            navigation.navigate('AddPet');
          }}>
            <Image style={styles.icon} source={require('../../assets/header/add.png')} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {
            navigation.navigate('Settings');
          }}>
            <Image style={styles.icon} source={require('../../assets/header/settings.png')} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: 15,
    // paddingHorizontal: 20,
    marginTop:20,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#076251'
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 250,
  },
  backButton: {
    padding: 5,
    zIndex: 999,
  },
  petsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginLeft: 10,
  },
  petAvatarWrapper: {
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: 50,
    padding: 2,
  },
  petAvatarActive: {
    borderColor: '#fff',
  },
  petAvatar: {
    width: 45,
    height: 45,
    borderRadius: 50,
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    height: 24,
    width: 24,
  },
});

export default Header;
