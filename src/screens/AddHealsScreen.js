import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';

const AddHealsScreen = ({ route, navigation }) => {
  const { title, record,  } = route.params || {}; 
  const { heals, addHeals, updateHeals, deleteHeals } = useGame();
  const fonts = useFont();
  const isEditMode = !!record;
  // console.log('route.params', route.params)

  const selectedCategory = heals.find((item) => item.title === title);
  // console.log('selectedCategory', selectedCategory)

  if (!selectedCategory) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>
          ⚠️ Category "{title}" not found
        </Text>
      </SafeAreaView>
    );
  }

  const template = selectedCategory.date[0];
  const fields = Object.keys(template).filter((k) => k !== 'id');

  const [form, setForm] = useState({});

  useEffect(() => {
    if (isEditMode && record) {
      const recordData = { ...record };
      delete recordData.id;
      setForm(recordData);
    } else {
      setForm(
        fields.reduce((acc, key) => ({ ...acc, [key]: '' }), {})
      );
    }
  }, [record, isEditMode]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    if (isEditMode) {
      updateHeals(title, record.id, form);
    } else {
      addHeals(title, form);
    }
    
    navigation.goBack();
  };

  const headerTitle = isEditMode ? `Edit ${title}` : `Add ${title.toLowerCase()}`;
  const saveButtonText = isEditMode ? 'Update' : 'Save';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image source={require('../../assets/category/back.png')} />
            </TouchableOpacity>
          <Text style={[styles.header, { fontFamily: fonts.medium }]}>
            {headerTitle}
          </Text>
        </View>

        {fields.map((key) => (
          <View key={key} style={styles.inputBlock}>
            <Text style={[styles.label, { fontFamily: fonts.regular }]}>
              {template[key]}:
            </Text>
            <TextInput
              value={form[key] || ''}
              onChangeText={(val) => handleChange(key, val)}
              placeholder={`Enter ${template[key].toLowerCase()}`}
              placeholderTextColor="#A9A9A9"
              style={[
                styles.input, 
                { fontFamily: fonts.regular },
                isEditMode && form[key] && styles.filledInput
              ]}
              editable={!isEditMode || key !== 'date'} // date может быть read-only
            />
          </View>
        ))}

        {/* Кнопки */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.saveButton, isEditMode && styles.updateButton]} 
            onPress={handleSave}
          >
            <Image source={require('../../assets/add/save.png')} />
          </TouchableOpacity>
          
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16433C',
  },
  scroll: {
    padding: 20,
    flexGrow: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    gap: 20
  },
  header: {
    color: '#FFFDE7',
    fontSize: 24,
    flex: 1,
  },
  deleteText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  inputBlock: {
    marginBottom: 20,
  },
  label: {
    color: '#FFFDE7',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#0E3B33',
    color: '#FFF',
    borderRadius: 32,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(211, 247, 204, 0.2)',
  },
  filledInput: {
    backgroundColor: 'rgba(211, 247, 204, 0.1)',
    borderColor: '#B2DF28',
  },
  buttonContainer: {
    marginTop: 30,
    gap: 12,
  },
  saveButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  updateButton: {
    backgroundColor: '#4CAF50',
  },
  saveText: {
    fontSize: 18,
    color: '#16433C',
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 32,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cancelText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '500',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    fontFamily: 'regular',
  },
});

export default AddHealsScreen;