import { useState, useCallback } from 'react';
import { View, Text, FlatList, Image, StyleSheet, Dimensions } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getCaptures } from '../database';
import { Capture, Phare } from '../types';
import phares from '../data/phares.json';

const { width } = Dimensions.get('window');
const CARD_SIZE = width / 3;

export default function CollectionScreen() {
  const [captures, setCaptures] = useState<Capture[]>([]);

  useFocusEffect(
    useCallback(() => {
      getCaptures().then(setCaptures);
    }, [])
  );

  if (captures.length === 0) {
    return (
      <View style={styles.vide}>
        <Text style={styles.videTexte}>Aucune capture pour l'instant.</Text>
        <Text style={styles.videTexte}>Photographiez des phares !</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={captures}
      keyExtractor={(item) => item.id.toString()}
      numColumns={3}
      renderItem={({ item }) => {
        const phare = (phares as Phare[]).find(p => p.id === item.phareId);
        return (
          <View style={styles.card}>
            <Image source={{ uri: item.uri }} style={styles.image} />
            <Text style={styles.nom} numberOfLines={2}>
              {phare?.nom ?? item.phareId}
            </Text>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  vide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  videTexte: {
    color: '#888',
    fontSize: 15,
  },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '70%',
    backgroundColor: '#eee',
  },
  nom: {
    fontSize: 9,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 2,
  },
});
