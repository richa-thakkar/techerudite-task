import React from 'react';
import { View, StyleSheet, Image,TouchableOpacity } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faImage, faChevronRight, faShareAlt, faHeart ,faShareFromSquare, faShareNodes } from '@fortawesome/free-solid-svg-icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addFavorite, removeFavorite } from '../store/favoritesSlice';
import { RootState, EventItem } from '../store';

type Props = {
  item: EventItem;
  onPress?: () => void;
};

const EventCard: React.FC<Props> = ({ item, onPress }) => {
  const dispatch = useAppDispatch();
  const favs = useAppSelector((s: RootState) => s.favorites);
  const isFav = !!favs.find((f) => f.id === item.id) || item.isFavorite;
  const [imageError, setImageError] = React.useState(false);

  const toggleFav = () => {
    if (isFav) dispatch(removeFavorite(item.id));
    else dispatch(addFavorite(item));
  };

  const imageUrl = imageError || !item.image ? null : item.image;

  return (
    <Card style={styles.card} onPress={onPress}>
      <View style={styles.container}>
        <View style={styles.imageContainer}>
          {imageUrl ? (
            <Image 
              source={{ uri: imageUrl }} 
              style={styles.image} 
              onError={() => setImageError(true)}
            />
          ) : (
            <View style={styles.placeholder}>
              <FontAwesomeIcon icon={faImage} size={30} color="#999" />
            </View>
          )}
        </View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
            <FontAwesomeIcon icon={faChevronRight} size={18} color="#666" style={styles.arrowIcon} />
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.dateText}>{item.date}</Text>
            <Text style={styles.locationText}>{item.location}</Text>
          </View>

          {item.price ? <Text style={styles.priceText}>{item.price}</Text> : null}

          <View style={styles.bottomRow}>
            <View style={styles.badgeContainer}>
              {item.danceStyles?.map((style, idx) => (
                <View key={idx} style={styles.badge}>
                  <Text style={styles.badgeText}>{style}</Text>
                </View>
              ))}
            </View>

            <View style={styles.actionIcons}>
              <TouchableOpacity onPress={() => {}} style={styles.iconButton}>
                <FontAwesomeIcon icon={faShareNodes} size={18} color="#666" />
              </TouchableOpacity>
              <TouchableOpacity onPress={toggleFav} style={styles.iconButton}>
                <FontAwesomeIcon icon={faHeart} size={18} color={isFav ? '#4CAF50' : '#666'} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  container: {
    flexDirection: 'row',
    padding: 12,
  },
  imageContainer: {
    marginRight: 12,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  placeholder: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    flex: 1,
  },
  arrowIcon: {
    margin: 0,
    padding: 0,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  dateText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  locationText: {
    fontSize: 12,
    color: '#999',
  },
  priceText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 8,
  },
  badgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
  },
  badge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  badgeText: {
    fontSize: 10,
    color: '#666',
    fontWeight: '500',
  },
  actionIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    gap: '6%'
  },
  // iconButton: {
  //   margin: 0,
  // },
});

export default EventCard;
