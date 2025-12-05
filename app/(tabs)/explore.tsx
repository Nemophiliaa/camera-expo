import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  FlatList,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useGallery } from '@/store/use-gallery';

export default function TabTwoScreen() {
  const { photoUris, removePhoto } = useGallery();

  const handleDelete = (index: number) => {
    Alert.alert(
      'Delete Photo',
      'Do you want to delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => removePhoto(index),
        },
      ]
    );
  };

  const renderItem = ({ item, index }: { item: string; index: number }) => (
    <TouchableOpacity
      style={styles.photoBox}
      onPress={() => handleDelete(index)}
    >
      <Image source={{ uri: item }} style={styles.photo} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.title}>Your Gallery</Text>
      {photoUris.length === 0 ? (
        <Text style={styles.emptyText}>No photos yet 📷</Text>
      ) : (
        <FlatList
          data={photoUris}
          renderItem={renderItem}
          keyExtractor={(_, i) => i.toString()}
          numColumns={2} 
          contentContainerStyle={styles.gallery}
        />
      )}
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000112',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Montserrat-Bold', 
    color: '#FFD301',
    marginBottom: 16,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#FFD301',
    textAlign: 'center',
    marginTop: 32,
    fontFamily: 'Montserrat-Bold', 
  },
  gallery: {
    gap: 16,
    justifyContent: 'center',
  },
  photoBox: {
    flex: 1,
    margin: 8,
    aspectRatio: 1,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1A1A1A',
  },
  photo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
