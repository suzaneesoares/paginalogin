import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import styles from './css/style';
import { TextInput } from 'react-native';
import { router } from 'expo-router';

export default function Login() {
    return (
        <View style={styles.container}>
            <View style={{ width: '100%', alignItems: 'center', marginTop: -20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 10 }}>
                    <Image source={require('../assets/sesilogo.png')} style={{ width: 160, height: 160, marginRight: 5 }} resizeMode="contain" />
                    <Image source={require('../assets/senailogo.png')} style={{ width: 160, height: 160 }} resizeMode="contain" />
                </View>
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>LOGIN</Text>
                    <TextInput placeholder="Insira seu CPF" style={styles.input} />
                </View>
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>SENHA</Text>
                    <TextInput placeholder="Insira sua senha" secureTextEntry style={styles.input} />
                </View>
            </View>
            <View style={{ width: '100%', alignItems: 'flex-end', paddingRight: 40, marginBottom: 20 }}>
                <TouchableOpacity onPress={() => router.push('forgot-password')}>
                    <Text style={{ color: 'blue' }}>Esqueci a senha</Text>
                </TouchableOpacity>
                <Text style={{ color: 'blue', marginTop: 5 }}>Cadastrar</Text>
            </View>
            <View style={{ width: '100%', paddingHorizontal: 20, marginBottom: 30 }}>
                <Button title='Entrar' />
            </View>
            <StatusBar style="auto" />
        </View>
    );
}