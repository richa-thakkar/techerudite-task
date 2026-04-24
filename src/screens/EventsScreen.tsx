import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Appbar } from 'react-native-paper';
import axios from 'axios';
import EventCard from '../components/EventCard';

const DEFAULT_TOKEN = '148|QwsMFixT9w9MgleAbukZtghUuKNZGxgR1SYDOVMk';

const EventsScreen = ({ navigation, route }: any) => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const token = route?.params?.token || DEFAULT_TOKEN;

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        'https://techeruditestaging.com/projects/plie-api/public/api/events-listing',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      const eventsData = res.data?.data?.events || [];
      
      const items = eventsData.map((it: any) => {
        const danceStyles = it.danceStyles?.map((ds: any) => ds.ds_name) || [];
        const price = it.event_price_from === it.event_price_to 
          ? `€${it.event_price_from}` 
          : `€${it.event_price_from} - €${it.event_price_to}`;

        return {
          id: String(it.event_date_id || it.event_id || Math.random()),
          title: it.event_name || 'Event',
          date: it.readable_to_date 
            ? `${it.created_at} - ${it.readable_to_date}` 
            : it.readable_from_date,
          location: `${it.city}, ${it.country}`,
          image: it.event_profile_img,
          price: price,
          danceStyles: danceStyles,
          isFavorite: it.isFavorite === 1,
          raw: it
        };
      });
      
      setEvents(items);
    } catch (e) {
      console.warn('events err', e);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hello Renzo!</Text>
        <Text style={styles.subtitle}>Are you ready to dance?</Text>
      </View>

      <FlatList
        data={events}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <EventCard item={item} onPress={() => {}} />
        )}
        contentContainerStyle={styles.listContent}
        refreshing={loading}
        onRefresh={fetchEvents}
        showsVerticalScrollIndicator={false}
      />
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
});

export default EventsScreen;
