import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Appbar, Text } from 'react-native-paper';
import { useAppSelector } from '../store/hooks';
import { RootState, EventItem } from '../store';
import EventCard from '../components/EventCard';

const FavoritesScreen = () => {
  const favs = useAppSelector((s: RootState) => s.favorites);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hello Renzo!</Text>
        <Text style={styles.subtitle}>Are you ready to dance?</Text>
      </View>

      {favs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text variant="bodyLarge">No favourites yet</Text>
        </View>
      ) : (
        <FlatList
          data={favs}
          keyExtractor={(i: EventItem) => i.id}
          renderItem={({ item }) => <EventCard item={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
 header: {
    paddingHorizontal: 20,
    paddingTop: '6%',
    paddingBottom: '8%',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default FavoritesScreen;
