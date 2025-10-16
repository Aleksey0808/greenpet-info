import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'react-native';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const InfoScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { heals, deleteHeals } = useGame();
  const recordItem = route.params?.item; 

  // console.log('🧾 Single record:', recordItem);

  const selectedCategory = heals.find(category => 
    category.date.some(record => record.id === recordItem?.id)
  );

  const title = selectedCategory?.title || 'Unknown';
  const categoryType = title === 'Vaccinations' ? 'vaccinations' :
                      title === 'Parasite Treatment' ? 'parasite' :
                      title === 'Hygiene & Care' ? 'hygiene' :
                      'medical';

  const renderSpecificFields = () => {
    switch (categoryType) {
      case 'vaccinations':
        return (
          <>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Vaccine:</Text>
              <Text style={styles.fieldValue}>{recordItem.vaccine || 'N/A'}</Text>
            </View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Series:</Text>
              <Text style={styles.fieldValue}>{recordItem.series || 'N/A'}</Text>
            </View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Valid until</Text>
              <Text style={styles.fieldValue}>{recordItem.valid || 'N/A'}</Text>
            </View>
          </>
        );

      case 'parasite':
        return (
          <>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Medication:</Text>
              <Text style={styles.fieldValue}>{recordItem.medication || 'N/A'}</Text>
            </View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Type:</Text>
              <Text style={styles.fieldValue}>{recordItem.type || 'N/A'}</Text>
            </View>
            {recordItem.valid && (
              <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Valid until:</Text>
                <Text style={styles.fieldValue}>{recordItem.valid}</Text>
              </View>
            )}
          </>
        );

      case 'hygiene':
        return (
          <>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Activities:</Text>
              <Text style={styles.fieldValue}>{recordItem.activities || 'N/A'}</Text>
            </View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Products:</Text>
              <Text style={styles.fieldValue}>{recordItem.products || 'N/A'}</Text>
            </View>
          </>
        );

      case 'medical':
        return (
          <>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Diagnosis:</Text>
              <Text style={styles.fieldValue}>{recordItem.diagnosis || 'N/A'}</Text>
            </View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Symptoms:</Text>
              <Text style={styles.fieldValue}>{recordItem.symptoms || 'N/A'}</Text>
            </View>
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Treatment:</Text>
              <Text style={styles.fieldValue}>{recordItem.treatment || 'N/A'}</Text>
            </View>
          </>
        );

      default:
        return <Text style={styles.noDataText}>No specific data</Text>;
    }
  };

  const renderCommonFields = () => (
    <>
      {recordItem.veterinarian && (
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Veterinarian:</Text>
          <Text style={styles.fieldValue}>{recordItem.veterinarian}</Text>
        </View>
      )}
      {recordItem.clinic && (
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Clinic:</Text>
          <Text style={styles.fieldValue}>{recordItem.clinic}</Text>
        </View>
      )}
      {recordItem.note && (
        <View style={styles.noteContainer}>
          <Text style={styles.fieldLabel}>Notes:</Text>
          <Text style={styles.noteText}>{recordItem.note}</Text>
        </View>
      )}
    </>
  );

  if (!recordItem) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>No record data</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header
        navigation={navigation}
        tape={true}
      />
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Image 
              source={require('../../assets/category/back.png')} 
              style={styles.icon}
            />
          </TouchableOpacity>
          
          <View style={styles.headerTitleContainer}>
            <Text style={styles.recordDateHeader}>
              {recordItem.date}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              deleteHeals(title, recordItem.id);
              navigation.goBack();
            }}
            style={styles.editButton}
          >
            <Image 
              source={require('../../assets/header/delete.png')} 
              style={styles.icon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('AddHeals', { 
              title, 
              record: recordItem 
            })}
            style={styles.editButton}
          >
            <Image 
              source={require('../../assets/header/edit.png')} 
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.recordContainer}>
          <View style={styles.specificFields}>
            {renderSpecificFields()}
          </View>

          <View style={styles.commonFields}>
            {renderCommonFields()}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16433C',
    paddingHorizontal: 20,
  },
  scrollContainer: {
    flex: 1,
    
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 0,
    backgroundColor: 'rgba(22, 67, 60, 0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(211, 247, 204, 0.1)',
  },
  backButton: {
    padding: 8,
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  recordDateHeader: {
    color: '#A8B5A2',
    fontSize: 24,
  },
  editButton: {
    padding: 8,
  },
  icon: {
    resizeMode: 'contain',
    tintColor: '#FFFDE7',
  },
  recordContainer: {
    padding: 20,
    paddingTop: 16,
  },
  dateHeader: {
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  dateText: {
    color: '#FFFDE7',
    fontSize: 20,
    fontWeight: '600',
  },
  specificFields: {
    // marginBottom: 24,
  },
  fieldContainer: {
    flexDirection: 'row',
    gap: 20,
    padding: 6,
    // marginBottom: 12,
  },
  fieldLabel: {
    color: '#A8B5A260',
    fontSize: 16,
    // marginBottom: 4,
    fontWeight: '500',
  },
  fieldValue: {
    color: '#FFFDE7',
    fontSize: 16,
    fontWeight: '600',
  },
  noteContainer: {
    // padding: 16,
    // marginTop: 16,
  },
  noteText: {
    color: '#CCC',
    fontSize: 16,
    fontStyle: 'italic',
    // marginTop: 8,
  },
  commonFields: {
    // marginTop: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 18,
    textAlign: 'center',
  },
  noDataText: {
    color: '#A8B5A2',
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default InfoScreen;