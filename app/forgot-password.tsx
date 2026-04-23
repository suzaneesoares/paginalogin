import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import styles from './css/style';
import { TextInput } from 'react-native';
import { router } from 'expo-router';

export default function ForgotPassword() {
    return (
        <View style={styles.container}>
            <View style={{ width: '100%', alignItems: 'center', marginTop: -20 }}>
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>NOVA SENHA</Text>
                    <TextInput placeholder="Insira sua nova senha" secureTextEntry style={styles.input} />
                </View>
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>CONFIRMAR SENHA</Text>
                    <TextInput placeholder="Confirme sua nova senha" secureTextEntry style={styles.input} />
                </View>
            </View>
            <View style={{ width: '100%', paddingHorizontal: 20, marginBottom: 30 }}>
                <Button title='Alterar Senha' onPress={() => router.back()} />
            </View>
            <StatusBar style="auto" />
        </View>
    );
}