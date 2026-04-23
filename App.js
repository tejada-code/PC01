import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  FlatList, Modal, SafeAreaView, StatusBar 
} from 'react-native';

const INITIAL_DATA = [
  { id: '1', name: 'Albahaca Fresca', qty: '200g' },
  { id: '2', name: 'Limones Sutil', qty: '1kg' },
];

export default function App() {
  const [screen, setScreen] = useState('login');
  const [items, setItems] = useState(INITIAL_DATA);
  const [modalVisible, setModalVisible] = useState(false);

  // Estados para los campos
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState('');

  // --- ESTADOS DE ERROR ---
  const [emailError, setEmailError] = useState('');
  const [passError, setPassError] = useState('');
  const [formError, setFormError] = useState('');

  // Lógica de Login con mensajes en pantalla
  const handleLogin = () => {
    let isValid = true;

    if (!email.includes('@')) {
      setEmailError('Correo inválido: debe contener un "@"');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (password.length < 6) {
      setPassError('Contraseña muy corta: mínimo 6 caracteres');
      isValid = false;
    } else {
      setPassError('');
    }

    if (isValid) setScreen('catalog');
  };

  // Lógica de Registro con mensaje en pantalla
  const addItem = () => {
    if (!newItemName.trim() || !newItemQty.trim()) {
      setFormError('Todos los campos son obligatorios');
      return;
    }

    const newItem = { id: Math.random().toString(), name: newItemName, qty: newItemQty };
    setItems([newItem, ...items]);
    setNewItemName('');
    setNewItemQty('');
    setFormError(''); // Limpiar error
    setModalVisible(false);
  };

  // --- PANTALLA LOGIN ---
  if (screen === 'login') {
    return (
      <View style={styles.loginContainer}>
        <Text style={styles.logo}>🌿 UrbanHarvest</Text>
        
        <TextInput 
          style={[styles.input, emailError ? styles.inputError : null]} 
          placeholder="Correo electrónico" 
          onChangeText={(text) => { setEmail(text); setEmailError(''); }}
          autoCapitalize="none"
        />
        {/* ERROR DE EMAIL */}
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

        <TextInput 
          style={[styles.input, passError ? styles.inputError : null]} 
          placeholder="Contraseña" 
          secureTextEntry 
          onChangeText={(text) => { setPassword(text); setPassError(''); }}
        />
        {/* ERROR DE PASSWORD */}
        {passError ? <Text style={styles.errorText}>{passError}</Text> : null}

        <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // --- PANTALLA CATÁLOGO ---
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Catálogo</Text>
        <TouchableOpacity onPress={() => setScreen('login')}>
          <Text style={{color: '#EF4444', fontWeight: 'bold'}}>Salir</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        contentContainerStyle={{padding: 20}}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSub}>{item.qty} disponible</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="fade">
        <SafeAreaView style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Nuevo Registro</Text>
          
          <TextInput 
            style={styles.input} 
            placeholder="¿Qué cosechaste?" 
            value={newItemName} 
            onChangeText={(text) => {setNewItemName(text); setFormError('');}} 
          />
          <TextInput 
            style={styles.input} 
            placeholder="Cantidad (ej. 2kg)" 
            value={newItemQty} 
            onChangeText={(text) => {setNewItemQty(text); setFormError('');}} 
          />

          {/* ERROR DEL FORMULARIO */}
          {formError ? <Text style={[styles.errorText, {textAlign: 'center'}]}>{formError}</Text> : null}

          <TouchableOpacity style={styles.primaryButton} onPress={addItem}>
            <Text style={styles.buttonText}>Publicar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => {setModalVisible(false); setFormError('');}} style={{marginTop: 20}}>
            <Text style={{textAlign: 'center', color: '#9CA3AF'}}>Cancelar</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  loginContainer: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#FFFFFF' },
  logo: { fontSize: 32, fontWeight: 'bold', color: '#10B981', textAlign: 'center', marginBottom: 40 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 20, 
    backgroundColor: 'white', 
    marginTop: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB'
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  input: { 
    backgroundColor: '#F3F4F6', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 5, // Espacio pequeño para que el error entre debajo
    borderWidth: 1, 
    borderColor: '#D1D5DB' 
  },
  inputError: {
    borderColor: '#EF4444', // Borde rojo si hay error
    backgroundColor: '#FEF2F2'
  },
  errorText: { 
    color: '#EF4444', 
    fontSize: 12, 
    marginBottom: 15, 
    marginLeft: 5,
    fontWeight: '600'
  },
  primaryButton: { backgroundColor: '#10B981', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 10, elevation: 2 },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  cardSub: { color: '#6B7280', marginTop: 5 },
  fab: { position: 'absolute', bottom: 30, right: 30, backgroundColor: '#10B981', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  fabText: { color: 'white', fontSize: 30 },
  modalContainer: { flex: 1, padding: 30, justifyContent: 'center' },
  modalTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' }
});