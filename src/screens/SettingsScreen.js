import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const { width } = Dimensions.get('window');

const SettingsScreen = ({ navigation, route }) => {
  const fonts = useFont();

  const handleTermsPress = () => {
      Linking.openURL('https://fundaro.click/greenpetinfo-policy');
    };

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.wrapperTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/category/back.png')} />
          </TouchableOpacity>
          <Text style={[styles.title, { fontFamily: fonts.medium }]}>Settings</Text>
        </View>
        <View style={styles.wrapper}>
          <TouchableOpacity style={styles.policy} onPress={handleTermsPress}>
            <Text style={styles.textLink}>Privacy policy</Text>
          </TouchableOpacity>
        </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16433C',
    padding: 20,
  },
  wrapperTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  title: {
    color: '#FFFDE7',
    fontSize: 24,
  },
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  policy: {
    marginTop: 200,
    borderWidth: 1,
    borderRadius: 32,
    borderColor: '#076251',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  textLink: {
    color: '#FFFDE7',
    fontSize: 22,
  },
});

export default SettingsScreen;
