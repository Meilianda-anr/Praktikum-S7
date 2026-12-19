import { ScrollView, StyleSheet, Text, View } from 'react-native';
import BannerPromo from '@/components/BannerPromo';
import KartuProduk from '@/components/KartuProduk';
import { WARNA } from '@/constants/warna';
import { DAFTAR_PRODUK } from '@/data/produk';

// Layar Beranda: menampilkan banner promo dan katalog produk dalam grid dua kolom.
export default function Beranda() {
  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={styles.konten}
      showsVerticalScrollIndicator={false}
    >
      <BannerPromo
        label="PROMO PRAKTIKUM"
        judul="Diskon Akhir Pekan"
        subjudul="Hemat hingga 30% untuk produk pilihan"
      />

      <View style={styles.barisJudul}>
        <Text style={styles.judulBagian}>Katalog Produk</Text>
        <Text style={styles.jumlahProduk}>{DAFTAR_PRODUK.length} produk</Text>
      </View>

      <View style={styles.grid}>
        {DAFTAR_PRODUK.map((item) => (
          <KartuProduk key={item.id} produk={item} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  konten: {
    padding: 16,
    paddingBottom: 32,
  },
  barisJudul: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  judulBagian: {
    fontSize: 18,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  jumlahProduk: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
});
