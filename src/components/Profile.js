import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import Ionicons from '@expo/vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const Profile = ({ pet, navigation }) => {
  const fonts = useFont();
  const { pets, updatePet } = useGame();

  const currentPet = pet || pets[0];

  if (!currentPet) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={[styles.emptyText, { fontFamily: fonts.medium }]}>
          No pet selected 🐾
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <ScrollView 
      showsVerticalScrollIndicator={false}
     contentContainerStyle={styles.scroll}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: currentPet.foto }} style={styles.image} />
     <TouchableOpacity 
        onPress={() => {
          navigation.navigate('AddPet', { 
            pet: currentPet  
          });
        }} 
        style={styles.editButton}
      >
        <Ionicons name="create-outline" size={22} color="#fff" />
      </TouchableOpacity>
      </View>

      <Text style={[styles.name, { fontFamily: fonts.bold }]}>
        {currentPet.name}
      </Text>

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Image source={require('../../assets/profile/🚺.png')} />
          <Text style={[styles.infoText, { fontFamily: fonts.medium }]}>
            {currentPet.gender}
          </Text>
        </View>

        <View style={styles.infoItem}>
          <Image source={require('../../assets/profile/🎂.png')} />
          <Text style={[styles.infoText, { fontFamily: fonts.medium }]}>
            {currentPet.age} y o
          </Text>
        </View>

        <View style={styles.infoItem}>
          <Image source={require('../../assets/profile/⚖️.png')} />
          <Text style={[styles.infoText, { fontFamily: fonts.medium }]}>
            {currentPet.weight} kg
          </Text>
        </View>
      </View>

      <Text style={[styles.detailsTitle, { fontFamily: fonts.medium }]}>
        Details
      </Text>

      <View style={styles.detailsContainer}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Breed</Text>
          <Text style={styles.detailValue}>{currentPet.bread}</Text>
        </View>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Date of birth</Text>
          <Text style={styles.detailValue}>{currentPet.birth}</Text>
        </View>
      </View>

      <View style={[styles.detailsContainer, { justifyContent: 'flex-start' }]}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>From</Text>
          <Text style={styles.detailValue}>{currentPet.from}</Text>
        </View>
      </View>

      {currentPet.note ? (
        <View style={styles.noteBox}>
          <Text style={styles.detailLabel}>Note</Text>
          <Text style={styles.detailValue}>{currentPet.note}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    alignItems: 'center',
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    height: 240,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  editButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#00000080',
    borderRadius: 50,
    padding: 6,
  },
  name: {
    color: '#fff',
    fontSize: 28,
    marginBottom: 16,
    textAlign: 'left',
    width: '100%',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
    backgroundColor: '#0F5C4E',
    borderRadius: 24,
    paddingVertical: 10,
  },
  infoItem: {
    flexDirection: 'column',
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    color: '#fff',
    fontSize: 16,
  },
  detailsTitle: {
    color: '#fff',
    fontSize: 20,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  detailBox: {
    backgroundColor: '#0F5C4E',
    borderRadius: 32,
    padding: 14,
    width: '48%',
    marginBottom: 8,
  },
  detailLabel: {
    color: '#A9C7C1',
    fontSize: 14,
    marginBottom: 4,
  },
  detailValue: {
    color: '#fff',
    fontSize: 16,
  },
  noteBox: {
    backgroundColor: '#0F5C4E',
    borderRadius: 32,
    padding: 14,
    width: '100%',
    marginTop: 12,
  },
  emptyText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default Profile;
