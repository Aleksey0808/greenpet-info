import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const [step, setStep] = useState(0);
  const fonts = useFont();

  const stepsData = [
    {
      title: 'Welcome to MyPet Info',
      text: 'Keep all your pet’s important details in one cozy place.Add photos, track health, and never forget a vet visit again. 🐶🐱',
      image: require('../../assets/welcome/image1.png')
    },
    {
      title: 'Stay Close to Your Pet’s Health',
      text: 'Record vaccines, treatments, and daily notes.Because your furry friend deserves the best care ❤️',
      image: require('../../assets/welcome/image2.png')
    }
  ]

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
        <SafeAreaView style={styles.container}>
          <Image style={{marginTop: 40,}} source={stepsData[step].image} />
          <View style={styles.wrapperText}>
            <Text style={[styles.title, {fontFamily: fonts.medium}]}>   
              {stepsData[step].title}
            </Text>
            <Text style={[styles.text, {fontFamily: fonts.regular}]}>   
              {stepsData[step].text}
            </Text>
          </View>
        
          <TouchableOpacity style={styles.nextButton} onPress={() => {
                handleNext();
              }}>
                <Image source={require('../../assets/welcome/next.png')} />
          </TouchableOpacity>
      </SafeAreaView>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
    gap: 20,
    backgroundColor: '#16433C',
  },
  wrapperText: {
    alignItems: 'flex-start',
    gap: 10,
  },
  title: {
    fontSize: 32,
    color: '#fff',
    // fontWeight: 900,
    textAlign: 'left',
  },
  text: { 
    fontSize: 24, 
    color: '#FFFDE7', 
    textAlign: 'left', 
    // fontWeight: 500,
  },
  nextButton: {
    marginTop: 40,
    // marginBottom: 40,
  },
});

export default WelcomeScreen;