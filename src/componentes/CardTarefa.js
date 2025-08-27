// path --> /src/componentes/CardTarefa.js

import { View, Text, StyleSheet } from 'react-native';

export default function CardTarefa({titulo, descricao, status}) {
    return (
        <View style={styles.card}>
            <View style={styles.conteudoTexto}>
                <Text style={styles.titulo}>{titulo}</Text>
                <Text style={styles.descricao}>{descricao}</Text>
            </View>
            <View style={styles.conteudoStatus}>
                <Text style={styles.status}>{status}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: { backgroundColor: 'cyan',
        borderRadius: 15,
        marginBottom: 15,
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    }, conteudoTexto: {
        flex: 1,
    },conteudoStatus: {
        marginLeft: 10,
    }, titulo: {
        fontSize: 18,
        color: '#333',
        fontWeight: 'bold'
    }, descricao: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    }, status: {
        fontSize: 12,
        color: '#FF0000',
        fontWeight: 'bold',
        textTransform: 'uppercase',
    }
});