import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

// Komponen KartuProduk: menampilkan ringkasan satu produk dalam bentuk kartu.
export default function KartuProduk({ produk }) {
  return (
    <View style={styles.kartu}>
      <View style={styles.wadahGambar}>
        <Image
          source={{ uri: produk.thumbnail }}
          style={styles.gambar}
          resizeMode="contain"
        />
      </View>

      <View style={styles.isi}>
        <View style={styles.badgeKategori}>
          <Text style={styles.teksKategori} numberOfLines={1}>
            {produk.category.replace(/-/g, ' ')}
          </Text>
        </View>

        <Text style={styles.judul} numberOfLines={2}>
          {produk.title}
        </Text>

        <View style={styles.barisBawah}>
          <Text style={styles.harga}>${produk.price.toFixed(2)}</Text>
          <View style={styles.wadahRating}>
            <Ionicons name="star" size={14} color={WARNA.bintang} />
            <Text style={styles.rating}>{produk.rating.toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    width: '48.5%',
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    overflow: 'hidden',
  },
  wadahGambar: {
    backgroundColor: WARNA.latarGambar,
    height: 140,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gambar: {
    width: '100%',
    height: '100%',
  },
  isi: {
    padding: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  badgeKategori: {
    alignSelf: 'flex-start',
    backgroundColor: WARNA.utamaMuda,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  teksKategori: {
    color: WARNA.utama,
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  judul: {
    color: WARNA.teks,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
    minHeight: 38,
    marginBottom: 8,
  },
  barisBawah: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  harga: {
    color: WARNA.utama,
    fontSize: 15,
    fontWeight: 'bold',
  },
  wadahRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    color: WARNA.teksRedup,
    fontSize: 12,
    fontWeight: '600',
  },
});
