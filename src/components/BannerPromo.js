import { StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';

// Komponen BannerPromo: menampilkan spanduk promosi di bagian atas katalog.
export default function BannerPromo({
  label = 'PROMO',
  judul = 'Koleksi Pilihan Minggu Ini',
  subjudul = 'Jelajahi produk unggulan dengan harga terbaik.',
}) {
  return (
    <View style={styles.banner}>
      <View style={styles.badge}>
        <Text style={styles.teksBadge}>{label}</Text>
      </View>
      <Text style={styles.judul}>{judul}</Text>
      <Text style={styles.subjudul}>{subjudul}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: WARNA.utama,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  teksBadge: {
    color: WARNA.kartu,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  judul: {
    color: WARNA.kartu,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subjudul: {
    color: WARNA.utamaMuda,
    fontSize: 13,
    lineHeight: 18,
  },
});
