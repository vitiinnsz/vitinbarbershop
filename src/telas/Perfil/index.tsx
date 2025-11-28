import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, FlatList, Alert, TextInput, Image, ScrollView } from "react-native";
import * as ImagePicker from 'expo-image-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Texto from '../../componentes/Texto';
import styles from './estilosPerfil';
import Styles from "./estilosPerfil";
import stylesGeral from '../estiloGeral';
import { supabase } from '../../services/supabase';
import { signOut } from '../../services/auth';
import { listarAgendamentos, Agendamento } from '../../services/agendamentos';
import { getProfile, upsertProfile, Profile } from '../../services/profile';
import { uploadProfilePhoto } from '../../services/upload';

export default function PerfilScreen() {
    const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
    const [loading, setLoading] = useState(false);
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [editMode, setEditMode] = useState(false);
    const [formNome, setFormNome] = useState('');
    const [formTelefone, setFormTelefone] = useState('');

    useEffect(() => {
        async function loadUserAndProfile() {
            const { data } = await supabase.auth.getUser();
            const email = data.user?.email ?? null;
            setUserEmail(email);
            if (data.user) {
                const prof = await getProfile(data.user.id);
                setProfile(prof);
                if (prof) {
                    setFormNome(prof.nome ?? '');
                    setFormTelefone(prof.telefone ?? '');
                }
            }
            // Só carregar agendamentos se não for admin
            if (email !== 'victor@admin.com') {
                await carregarAgendamentos();
            }
        }
        loadUserAndProfile();
    }, []);

    async function carregarAgendamentos() {
        setLoading(true);
        try {
            const data = await listarAgendamentos();
            setAgendamentos(data);
        } catch (e) {
            console.log('Perfil -> erro ao carregar agendamentos:', e);
        } finally {
            setLoading(false);
        }
    }

    async function handleSaveProfile() {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        try {
            await upsertProfile({
                id: user.id,
                nome: formNome,
                telefone: formTelefone,
            });
            const updated = await getProfile(user.id);
            setProfile(updated);
            setEditMode(false);
            Alert.alert('Sucesso', 'Perfil salvo!');
        } catch (e) {
            console.error('Erro ao salvar perfil:', e);
            Alert.alert('Erro', 'Não foi possível salvar o perfil.');
        }
    }

    async function handleChangePhoto() {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert('Permissão necessária', 'Precisamos de acesso à galeria para alterar a foto.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
        });

        if (!result.canceled && result.assets[0].uri) {
            try {
                const publicUrl = await uploadProfilePhoto(user.id, result.assets[0].uri);
                if (publicUrl) {
                    await upsertProfile({ id: user.id, foto_url: publicUrl });
                    const updated = await getProfile(user.id);
                    setProfile(updated);
                    Alert.alert('Sucesso', 'Foto atualizada!');
                } else {
                    Alert.alert('Erro', 'Não foi possível fazer o upload da foto.');
                }
            } catch (e) {
                console.error('Erro ao alterar foto:', e);
                Alert.alert('Erro', 'Não foi possível alterar a foto.');
            }
        }
    }

    async function handleLogout() {
        Alert.alert('Sair', 'Tem certeza que deseja sair?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Sair',
                style: 'destructive',
                onPress: async () => {
                    await signOut();
                },
            },
        ]);
    }

    return (
        <View style={styles.container}>
            {userEmail !== 'victor@admin.com' ? (
                // Cliente: mostra perfil + agendamentos
                <FlatList
                    style={{ flex: 1 }}
                    data={agendamentos}
                    keyExtractor={item => item.id}
                    ListHeaderComponent={
                        <View style={{ padding: 16 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                                <Texto style={{ fontSize: 24, fontWeight: 'bold', color: '#fff' }}>Perfil</Texto>
                            </View>

                            <View style={{ alignItems: 'center', marginBottom: 24 }}>
                                <TouchableOpacity onPress={handleChangePhoto}>
                                    {profile?.foto_url ? (
                                        <Image source={{ uri: profile.foto_url }} style={{ width: 120, height: 120, borderRadius: 60, borderWidth: 3, borderColor: '#00BFFF' }} />
                                    ) : (
                                        <View style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: '#111', borderWidth: 3, borderColor: '#00BFFF', justifyContent: 'center', alignItems: 'center' }}>
                                            <Ionicons name="camera" size={48} color="#00BFFF" />
                                        </View>
                                    )}
                                </TouchableOpacity>
                                <Text style={{ color: '#00BFFF', marginTop: 12, fontFamily: 'BebasNeue_400Regular', fontSize: 16 }}>Toque para alterar a foto</Text>
                            </View>

                            {userEmail && (
                                <View style={{ marginBottom: 24 }}>
                                    <Text style={Styles.text}>E-mail</Text>
                                    <Text style={{ color: '#ccc', fontSize: 16, padding: 12, backgroundColor: '#111', borderRadius: 8 }}>
                                        {userEmail}
                                    </Text>
                                </View>
                            )}

                            <View style={{ marginBottom: 24 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                    <Texto style={{ fontSize: 20, fontWeight: 'bold', color: '#fff' }}>Dados do perfil</Texto>
                                    <TouchableOpacity onPress={() => setEditMode(!editMode)}>
                                        <Ionicons name={editMode ? 'save' : 'create-outline'} size={24} color="#00BFFF" />
                                    </TouchableOpacity>
                                </View>

                                <Text style={Styles.text}>Nome completo</Text>
                                {editMode ? (
                                    <TextInput style={Styles.input} value={formNome} onChangeText={setFormNome} />
                                ) : (
                                    <Text style={{ color: '#ccc', fontSize: 16, padding: 12, backgroundColor: '#111', borderRadius: 8, marginBottom: 12 }}>
                                        {profile?.nome || 'Não informado'}
                                    </Text>
                                )}

                                <Text style={Styles.text}>Telefone</Text>
                                {editMode ? (
                                    <TextInput style={Styles.input} value={formTelefone} onChangeText={setFormTelefone} keyboardType="phone-pad" />
                                ) : (
                                    <Text style={{ color: '#ccc', fontSize: 16, padding: 12, backgroundColor: '#111', borderRadius: 8, marginBottom: 12 }}>
                                        {profile?.telefone || 'Não informado'}
                                    </Text>
                                )}

                                {editMode && (
                                    <TouchableOpacity style={stylesGeral.botaoAudio} onPress={handleSaveProfile}>
                                        <Text style={stylesGeral.textoBotao}>Salvar perfil</Text>
                                    </TouchableOpacity>
                                )}
                            </View>

                            <Texto style={{ fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 12 }}>Seu agendamento</Texto>
                        </View>
                    }
                    renderItem={({ item }) => (
                        <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#333' }}>
                            <Text style={{ color: '#fff', fontWeight: 'bold' }}>{item.cliente_nome} - {item.servico}</Text>
                            <Text style={{ color: '#ccc' }}>{new Date(item.data_hora).toLocaleString()}</Text>
                            {item.observacoes ? <Text style={{ color: '#aaa' }}>{item.observacoes}</Text> : null}
                        </View>
                    )}
                    ListEmptyComponent={!loading ? <Text style={{ color: '#aaa', textAlign: 'center', marginTop: 20 }}>Nenhum agendamento encontrado.</Text> : null}
                    contentContainerStyle={{ paddingBottom: 80 }}
                />
            ) : (
                // Admin: mostra apenas perfil sem agendamentos
                <ScrollView style={{ flex: 1 }}>
                    <View style={{ padding: 16 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                            <Texto style={{ fontSize: 24, fontWeight: 'bold', color: '#fff' }}>Perfil Administrador</Texto>
                        </View>

                        <View style={{ alignItems: 'center', marginBottom: 24 }}>
                            <TouchableOpacity onPress={handleChangePhoto}>
                                {profile?.foto_url ? (
                                    <Image source={{ uri: profile.foto_url }} style={{ width: 120, height: 120, borderRadius: 60, borderWidth: 3, borderColor: '#00BFFF' }} />
                                ) : (
                                    <View style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: '#111', borderWidth: 3, borderColor: '#00BFFF', justifyContent: 'center', alignItems: 'center' }}>
                                        <Ionicons name="camera" size={48} color="#00BFFF" />
                                    </View>
                                )}
                            </TouchableOpacity>
                            <Text style={{ color: '#00BFFF', marginTop: 12, fontFamily: 'BebasNeue_400Regular', fontSize: 16 }}>Toque para alterar a foto</Text>
                        </View>

                        {userEmail && (
                            <View style={{ marginBottom: 24 }}>
                                <Text style={Styles.text}>E-mail</Text>
                                <Text style={{ color: '#ccc', fontSize: 16, padding: 12, backgroundColor: '#111', borderRadius: 8 }}>
                                    {userEmail}
                                </Text>
                            </View>
                        )}

                        <View style={{ marginBottom: 24 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                <Texto style={{ fontSize: 20, fontWeight: 'bold', color: '#fff' }}>Dados do perfil</Texto>
                                <TouchableOpacity onPress={() => setEditMode(!editMode)}>
                                    <Ionicons name={editMode ? 'save' : 'create-outline'} size={24} color="#00BFFF" />
                                </TouchableOpacity>
                            </View>

                            <Text style={Styles.text}>Nome completo</Text>
                            {editMode ? (
                                <TextInput style={Styles.input} value={formNome} onChangeText={setFormNome} />
                            ) : (
                                <Text style={{ color: '#ccc', fontSize: 16, padding: 12, backgroundColor: '#111', borderRadius: 8, marginBottom: 12 }}>
                                    {profile?.nome || 'Não informado'}
                                </Text>
                            )}

                            <Text style={Styles.text}>Telefone</Text>
                            {editMode ? (
                                <TextInput style={Styles.input} value={formTelefone} onChangeText={setFormTelefone} keyboardType="phone-pad" />
                            ) : (
                                <Text style={{ color: '#ccc', fontSize: 16, padding: 12, backgroundColor: '#111', borderRadius: 8, marginBottom: 12 }}>
                                    {profile?.telefone || 'Não informado'}
                                </Text>
                            )}

                            {editMode && (
                                <TouchableOpacity style={Styles.botaoCriarConta} onPress={handleSaveProfile}>
                                    <Text style={Styles.textoBotao}>Salvar perfil</Text>
                                </TouchableOpacity>
                            )}

                            <View style={{ marginTop: 32, padding: 16, backgroundColor: '#111', borderRadius: 8 }}>
                                <Text style={{ color: '#00BFFF', fontSize: 16, textAlign: 'center', marginBottom: 8 }}>
                                    Acesso Administrativo
                                </Text>
                                <Text style={{ color: '#ccc', fontSize: 14, textAlign: 'center' }}>
                                    Para gerenciar agendamentos, acesse a aba "Agendamentos"
                                </Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            )}

            {/* Botão de Sair no final do conteúdo */}
            <TouchableOpacity 
                style={[Styles.botaoCriarConta, { 
                    backgroundColor: '#003d82', 
                    marginTop: 20,
                    marginBottom: 20,
                    borderWidth: 2,
                    borderColor: '#00BFFF',
                    shadowColor: '#00BFFF',
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.8,
                    shadowRadius: 8,
                    elevation: 8,
                }]} 
                onPress={handleLogout}
            >
                <Text style={Styles.textoBotao}>Sair</Text>
            </TouchableOpacity>
        </View>
    );
}
