import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { useGame } from '../context/GameContext';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useFont } from '../context/FontContext';

const DeleteModal = ({ isVisible, onClose, date, id}) => {
  const fonts = useFont();
  const { deleteTrip } = useGame();
  // console.log('date', date)

  if (!isVisible) return null;

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={onClose}>
    <View style={styles.container}>
      <View style={styles.content}>
        <MaterialCommunityIcons name="delete-alert" size={34} color="#22f623" />
        <Text style={[styles.title, {fontFamily: fonts.regular}]}>Delete Travel</Text>
        <Text style={[styles.text, {fontFamily: fonts.regular}]}>
          Are you sure you want to delete the post from {date}?
          This action cannot be undone.
        </Text>
        <View style={styles.buttonWrapper}>
          <TouchableOpacity style={[styles.button, {backgroundColor: '#a00b0bff'}]} onPress={onClose}>
            <MaterialIcons name="cancel" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => {
            deleteTrip(id);
            onClose();
          }}>
            <AntDesign name="check-square" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.67)',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#272827ff",
    padding: 20,
    borderRadius: 22,
    gap: 20,
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 100,
  },
  button: {
    backgroundColor: '#22f623',
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },
  title: {
    color: '#fff',
    fontSize: 26,
  },
  text: {
    color: '#8f8f8fff',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default DeleteModal;