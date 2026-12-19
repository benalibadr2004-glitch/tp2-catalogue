import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CatalogueScreen() {
    const nombreProduits = 3;
    const valeurStock = 1960;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Catalogue des produits
            </Text>

            <Text>
                Nombre de produits disponibles : {nombreProduits}
            </Text>

            <Text>
                Valeur totale du stock : {valeurStock} MAD
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
})
