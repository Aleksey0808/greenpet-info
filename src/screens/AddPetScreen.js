import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Dimensions,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import * as ImagePicker from 'expo-image-picker';

const { width } = Dimensions.get('window');

const AddPetScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { addPet, updatePet } = useGame();
  
  const isEditMode = route.params?.pet;
  const existingPet = isEditMode ? route.params.pet : null;
  
  const [foto, setFoto] = useState(null);
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [bread, setBread] = useState('');
  const [birth, setBirth] = useState('');
  const [from, setFrom] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (isEditMode && existingPet) {
      setFoto(existingPet.foto);
      setName(existingPet.name || '');
      setGender(existingPet.gender || '');
      setAge(existingPet.age || '');
      setWeight(existingPet.weight || '');
      setBread(existingPet.bread || '');
      setBirth(existingPet.birth || '');
      setFrom(existingPet.from || '');
      setNote(existingPet.note || '');
    }
  }, [existingPet, isEditMode]);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert('Permission Denied', 'You need to grant permission to access the media library.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const removeImage = () => {
    setFoto(null);
  };

  const validateForm = () => {
    if (!name || !gender || !age || !weight || !bread || !birth || !from) {
      Alert.alert('Validation Error', 'Please fill all required fields');
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const petData = {
      foto: foto || existingPet?.foto, 
      name,
      gender,
      age: parseInt(age),
      weight: parseFloat(weight),
      bread,
      birth,
      from,
      note,
    };

    if (isEditMode) {
      updatePet(existingPet.id, petData);
    } else {
      addPet(petData);
    }

    navigation.goBack();
  };

  const handleDelete = () => {
    if (isEditMode) {
      Alert.alert(
        'Delete Pet',
        `Are you sure you want to delete ${existingPet.name}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => {
              // TODO: Добавить deletePet в GameContext
              // deletePet(existingPet.id);
              Alert.alert('Not implemented', 'Delete function needed in GameContext');
              navigation.goBack();
            },
          },
        ]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/category/back.png')} />
          </TouchableOpacity>
          
        </View>

        <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
          {foto ? (
            <View style={styles.imageWrapper}>
              <Image source={{ uri: foto }} style={styles.foto} />
              {/* <TouchableOpacity style={styles.removeImageButton} onPress={removeImage}>
                <Image 
                  source={require('../../assets/add/remove.png')} 
                  style={styles.removeIcon}
                />
              </TouchableOpacity> */}
            </View>
          ) : (
            <View style={styles.placeholderContainer}>
              <Image source={require('../../assets/add/Icon.png')} style={styles.placeholderIcon} />
              <Text style={styles.placeholderText}>Tap to add photo</Text>
            </View>
          )}
        </TouchableOpacity>

        <View style={styles.form}>
          <Text style={[styles.label, { fontFamily: fonts.regular }]}>Name *</Text>
          <TextInput
            style={[styles.input, name && styles.filledInput]}
            value={name}
            onChangeText={setName}
            placeholder="Enter pet name"
            placeholderTextColor="#A9A9A9"
          />

          <Text style={[styles.label, { fontFamily: fonts.regular }]}>Gender *</Text>
          <TextInput
            style={[styles.input, gender && styles.filledInput]}
            value={gender}
            onChangeText={setGender}
            placeholder="Male/Female"
            placeholderTextColor="#A9A9A9"
          />

          <Text style={[styles.label, { fontFamily: fonts.regular }]}>Age (years) *</Text>
          <TextInput
            style={[styles.input, age && styles.filledInput]}
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
            placeholder="e.g. 2"
            placeholderTextColor="#A9A9A9"
          />

          <Text style={[styles.label, { fontFamily: fonts.regular }]}>Weight (kg) *</Text>
          <TextInput
            style={[styles.input, weight && styles.filledInput]}
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
            placeholder="e.g. 5.5"
            placeholderTextColor="#A9A9A9"
          />

          <Text style={[styles.label, { fontFamily: fonts.regular }]}>Breed *</Text>
          <TextInput
            style={[styles.input, bread && styles.filledInput]}
            value={bread}
            onChangeText={setBread}
            placeholder="e.g. Labrador"
            placeholderTextColor="#A9A9A9"
          />

          <Text style={[styles.label, { fontFamily: fonts.regular }]}>Date of birth *</Text>
          <TextInput
            style={[styles.input, birth && styles.filledInput]}
            value={birth}
            onChangeText={setBirth}
            placeholder="DD.MM.YYYY"
            placeholderTextColor="#A9A9A9"
          />

          <Text style={[styles.label, { fontFamily: fonts.regular }]}>From *</Text>
          <TextInput
            style={[styles.input, from && styles.filledInput]}
            value={from}
            onChangeText={setFrom}
            placeholder="Where adopted/bought"
            placeholderTextColor="#A9A9A9"
          />

          <Text style={[styles.label, { fontFamily: fonts.regular }]}>Notes</Text>
          <TextInput
            style={[styles.input, { height: 120, textAlignVertical: 'top' }, note && styles.filledInput]}
            multiline
            numberOfLines={4}
            value={note}
            onChangeText={setNote}
            placeholder="Additional information..."
            placeholderTextColor="#A9A9A9"
          />
        </View>

        <TouchableOpacity style={[styles.saveButton, isEditMode && styles.updateButton]} onPress={handleSave}>
          <Image source={require('../../assets/add/save.png')} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16433C',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    color: '#FFFDE7',
    fontSize: 24,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  imageContainer: {
    width: '100%',
    alignSelf: 'center',
    marginBottom: 24,
  },
  imageWrapper: {
    position: 'relative',
  },
  foto: {
    width: '100%',
    height: 250,
    borderRadius: 20,
  },
  removeImageButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 20,
    padding: 8,
  },
  removeIcon: {
    width: 20,
    height: 20,
    tintColor: '#FFF',
  },
  placeholderContainer: {
    width: '100%',
    height: 250,
    borderRadius: 20,
    backgroundColor: '#076251',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(211, 247, 204, 0.3)',
    borderStyle: 'dashed',
  },
  placeholderIcon: {
    width: 60,
    height: 60,
    marginBottom: 10,
    tintColor: '#FFFDE7',
  },
  placeholderText: {
    color: '#FFFDE7',
    fontSize: 16,
    textAlign: 'center',
  },
  form: {
    marginBottom: 24,
  },
  label: {
    color: '#FFFDE7',
    marginBottom: 8,
    fontSize: 16,
    fontWeight: '500',
  },
  input: {
    color: '#FFF',
    padding: 14,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: '#D3F7CC',
    fontSize: 16,
    marginBottom: 16,
  },
  filledInput: {
    borderColor: '#D3F7CC',
  },
  saveButton: {
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateButton: {
  },
});

export default AddPetScreen;