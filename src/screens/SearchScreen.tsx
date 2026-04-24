import React from 'react';
import { View, StyleSheet ,Text} from 'react-native';
// import { Text } from 'react-native-paper';

const SearchScreen = () => {
  return (
    <View style={styles.container}>
      <Text >Search</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default SearchScreen;
