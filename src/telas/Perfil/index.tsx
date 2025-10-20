import React, {useState} from "react";
import {Card} from 'react-native-paper';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from "@react-native-async-storage/async-storage";

import Texto from '../../componentes/Texto'
import styles from './estilosPerfil';
import Styles from "./estilosPerfil";

export default function Index(){
    
    const[facing, setFacing] = useState<CameraType>('back');
    const[permission, requestPermission] = useCameraPermissions();
    
    //Info do usuário
    const[nome, setNome] = useState('');
    const[email, setEmail] = useState('');
    const[numero, setNumero] = useState('');
    const[cpf, setCpf] = useState('');

    if(!permission) {
        return <View/>;
    }

    if(!permission.granted){
        return <View style={styles.container}>
                    <Texto style={styles.message}>Precisamos da sua autorização para exibir a câmera</Texto>
                    <TouchableOpacity onPress={requestPermission}>
                        <Texto>Permitir</Texto>
                    </TouchableOpacity>
                </View>
    }

    function toggleCameraFacing(){
        setFacing(current=>(current === 'back' ? 'front' : 'back'));
    }

    async function salvarDados(){
        const usuario = { nome, email, numero, cpf };
        await AsyncStorage.setItem('usuario', JSON.stringify(usuario));
        alert('Perfil salvo com sucesso!');
        console.log(usuario);
    }

    return (
        <View style={styles.container}>
            <CameraView facing={facing} style={styles.camera}>
                <View style={styles.cameraContainer}>
                    <TouchableOpacity style={styles.cameraVirarBotao} onPress={toggleCameraFacing}>
                        <Ionicons name="reload" size={30} color="#050518"></Ionicons>
                    </TouchableOpacity>
                </View>
            </CameraView>
            
            {/* ScrollView voltou igual antes */}
            <ScrollView style={{ flex: 1 }}>
                <Card mode='elevated' style={styles.cardContainer}>
                    <Card.Content>
                        <Texto style={styles.text}>Nome completo</Texto>
                        <TextInput style={styles.input} value ={nome} onChangeText={setNome}/>
                        
                        <Texto style={styles.text}>E-Mail</Texto>
                        <TextInput style={styles.input} value ={email} onChangeText={setEmail}/>

                        <Texto style={styles.text}>Numero</Texto>
                        <TextInput style={styles.input} keyboardType="numeric" value ={numero} onChangeText={setNumero}/>
                        
                        <Texto style={styles.text}>CPF</Texto>
                        <TextInput style={styles.input} value ={cpf} onChangeText={setCpf}/>

                        <TouchableOpacity style={Styles.botaoCriarConta}>
                            <Text style={Styles.textoBotao}>Login</Text>
                        </TouchableOpacity>

                        {/* Novo usuário agora também salva */}
                        <TouchableOpacity style={Styles.botaoCriarConta} onPress={salvarDados}>
                            <Text style={Styles.textoBotao}>Novo usuario</Text>
                        </TouchableOpacity>
                    </Card.Content>

                    <Card.Actions>
                        <TouchableOpacity style={Styles.botaoCriarConta} onPress={salvarDados}>
                            <Text style={Styles.textoBotao}>Salvar</Text>
                        </TouchableOpacity>
                    </Card.Actions>
                </Card>
            </ScrollView>
        </View>
    );
}
