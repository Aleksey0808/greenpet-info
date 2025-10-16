import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [heals, setHeals] = useState(
    [
    {
      id: 1,
      title: 'Vaccinations',
      icon: '💉',
      date: [{
        date: 'Date',
        vaccine: 'Vaccine',
        series: 'Series',
        veterinarian: 'Veterinarian',
        clinic: 'Clinic',
        valid: 'Valid until:',
        note: 'Notes',
      }]
    },
    {
      id: 2,
      title: 'Parasite Treatment',
      icon: '🦟',
      date: [{
        date: 'Date',
        medication: 'Medication',
        type: 'Type',
        veterinarian: 'Veterinarian',
        clinic: 'Clinic',
        valid: 'Valid until:',
        note: 'Notes',
      }]
    },
    {
      id: 3,
      title: 'Hygiene & Care',
      icon: '🦷',
      date: [{
        date: 'Date',
        activities: 'Activities',
        products: 'Products',
        veterinarian: 'Veterinarian',
        clinic: 'Clinic',
        note: 'Notes',
      }]
    },
    {
      id: 4,
      title: 'Medical Notes',
      icon: '🏥',
      date: [{
        date: 'Date',
        diagnosis: 'Diagnosis',
        symptoms: 'Symptoms',
        treatment: 'Treatment',
        veterinarian: 'Veterinarian',
        clinic: 'Clinic',
        note: 'Notes',
      }]
    }
  ]
  );
  const [pets, setPets] = useState([]); 

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedHeals = await AsyncStorage.getItem('heals');
        if (savedHeals !== null) setHeals(JSON.parse(savedHeals) || {});
        const savedPets = await AsyncStorage.getItem('pets');
        if (savedPets !== null) setPets(JSON.parse(savedPets) || []);
      } catch (e) {
        console.log('Error loading data from AsyncStorage:', e);
        setPets([])
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('heals', JSON.stringify(heals));
        await AsyncStorage.setItem('pets', JSON.stringify(pets));
      } catch (e) {
        console.log('Error saving data to AsyncStorage:', e);
      }
    };
    saveData();
  }, [heals, pets]);

  const addHeals = (title, newHeals) => {
    const recordHealId = { id: Date.now(), ...newHeals };
    setHeals(prev => 
      prev.map(item =>
        item.title === title 
        ? {...item, date: [...item.date, recordHealId]}
        : item
      )
    );
  };

  const updateHeals = (title, id, newHeals) => {
  setHeals(prev =>
    prev.map(item =>
      item.title === title
        ? {
            ...item,
            date: item.date.map(heal =>
              heal.id === id ? { ...heal, ...newHeals } : heal
            ),
          }
        : item
    )
  );
};

const deleteHeals = (title, id) => {
  setHeals(prev =>
    prev.map(item =>
      item.title === title
        ? { ...item, date: item.date.filter(heal => heal.id !== id) }
        : item
    )
  );
};


  const addPet = (pet) => {
    const newPet = {
      id: Date.now(),
      foto: pet.foto,
      name: pet.name,
      gender: pet.gender,
      age: pet.age,
      weight: pet.weight,
      bread: pet.bread,
      birth: pet.birth,
      from: pet.from,
      note: pet.note,
    };
    setPets((prev) => [...prev, newPet]);
  };

const updatePet = (id, newPet) => {
  setPets(prev =>
    prev.map(pet =>
      pet.id === id 
        ? { ...pet, ...newPet }  // ← Простое обновление объекта
        : pet
    )
  );
};

  const deletePet = (id) => {
    setPets((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <GameContext.Provider value={{ addPet, deletePet, pets, updatePet, addHeals, updateHeals, heals, deleteHeals }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);