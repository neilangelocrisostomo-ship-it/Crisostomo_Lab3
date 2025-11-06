import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  SafeAreaView,
  Keyboard,
  TouchableOpacity,
  Platform, 
} from 'react-native';


const App = () => {
  const [enteredBrand, setEnteredBrand] = useState('');
  const [brandList, setBrandList] = useState([]);
  
  const [showConfirmation, setShowConfirmation] = useState(false); 
 
  const [lastAddedBrand, setLastAddedBrand] = useState(''); 

  const brandInputHandler = (enteredText) => {
    setEnteredBrand(enteredText);
    
    if (showConfirmation) {
        setShowConfirmation(false);
    }
  };

  const addBrandHandler = () => {
    const trimmedBrand = enteredBrand.trim();

    if (trimmedBrand.length === 0) {
      alert('Oops! Please type a brand name before adding.');
      return;
    }

   
    setBrandList((currentBrands) => [
      ...currentBrands,
      { id: Math.random().toString(), value: trimmedBrand },
    ]);

    
    setLastAddedBrand(trimmedBrand);
    setShowConfirmation(true);


    setEnteredBrand('');
    Keyboard.dismiss();
    
    
    setTimeout(() => {
        setShowConfirmation(false);
    }, 3000); 
  };

  const BrandItem = (props) => {
    return (
      <View style={styles.listItem}>
        <Text style={styles.brandText}>{props.title}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.appTitle}>My Favorite Clothing Brands </Text>
      <Text style={styles.description}>
        A simple React Native app where the user can add their favorite clothing brands to a list.
      </Text>

  
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Add a new brand..."
          placeholderTextColor="#A0A0A0" 
          style={styles.textInput}
          onChangeText={brandInputHandler}
          value={enteredBrand}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={addBrandHandler}
          activeOpacity={0.7}
        >
          <Text style={styles.addButtonText}>ADD</Text>
        </TouchableOpacity>
      </View>

      
      {showConfirmation && (
        <View style={styles.confirmationBox}>
            <Text style={styles.confirmationText}>
                 The entered text is added to the list.
            </Text>
        </View>
      )}
    
      <Text style={styles.listHeader}>The brands:</Text>
      <FlatList
        keyExtractor={(item) => item.id}
        data={brandList}
        renderItem={(itemData) => <BrandItem title={itemData.item.value} />}
        style={styles.listContainer}
        contentContainerStyle={styles.listContentContainer} 
        ListEmptyComponent={() => (
            <Text style={styles.emptyListText}>
               Start adding some!
            </Text>
        )}
      />
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({

 
  confirmationBox: {
    backgroundColor: '#9ACD32', 
    padding: 10,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  confirmationText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
  },
 
  screen: {
    paddingTop: 50,
    padding: 25, 
    flex: 1,
    backgroundColor: '#F5F5DC', 
  },
  appTitle: {
    fontSize: 32, 
    fontWeight: 'bold',
    color: '#8B4513', 
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif', 
  },
  description: {
    fontSize: 15,
    color: '#4A4A4A', 
    textAlign: 'center',
    marginBottom: 30, 
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#D2B48C', 
    fontFamily: Platform.OS === 'ios' ? 'Lato' : 'sans-serif',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25, 
    backgroundColor: '#FFFAF0', 
    padding: 12,
    borderRadius: 10, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3, 
  },
  textInput: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#D2B48C',
    borderRadius: 7,
    marginRight: 12,
    fontSize: 17,
    backgroundColor: '#FDF5E6', 
    color: '#4A4A4A', 
  },
  addButton: {
    backgroundColor: '#CD853F', 
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 7,
    minWidth: 90,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#CD853F', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 4,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 17,
    fontFamily: Platform.OS === 'ios' ? 'Avenir-Heavy' : 'sans-serif-medium',
  },
  listHeader: {
    fontSize: 22,
    fontWeight: '600',
    color: '#8B4513', 
    marginTop: 15,
    marginBottom: 15, 
    paddingLeft: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#CD853F', 
    fontFamily: Platform.OS === 'ios' ? 'Palatino' : 'serif',
  },
  listContainer: {
    flex: 1,
  },
  listContentContainer: {
    paddingBottom: 20, 
  },
  listItem: {
    padding: 18,
    marginVertical: 7,
    backgroundColor: '#FFFAF0', 
    borderColor: '#D2B48C', 
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    flexDirection: 'row', 
    alignItems: 'center',
  },
  brandText: {
    color: '#4A4A4A', 
    fontSize: 18,
    fontFamily: Platform.OS === 'ios' ? 'Gill Sans' : 'sans-serif',
    flex: 1, 
  },
  emptyListText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 17,
    color: '#A0A0A0', 
    fontStyle: 'italic',
    fontFamily: Platform.OS === 'ios' ? 'Verdana' : 'sans-serif',
  }
});

export default App;