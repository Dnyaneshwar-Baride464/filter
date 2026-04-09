import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Margins from '../styles/margin';
import Color from '../styles/Colors';
import Sizes from '../styles/Sizes';
import Borders from '../styles/Borders'
// import fetchProducts from '../Api/GetApi'

const ShopPage = ({ route }) => {

  const Navigation = useNavigation()
  const { selctedProduct } = route.params;

  const vip = require('../Assets/vip.png')
  const nearestStore = require('../Assets/nearestStore.png')
  const returnPloicy = require('../Assets/returnPloicy.png')
  const BackArrow = require('../Assets/BackArrow.png')
  const cartImg = require('../Assets/cartImg.png')

  const goToMart = require('../Assets/goToMart.png')
  return (
    <View style={styles.WishListContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => Navigation.goBack()}>
          <Image source={BackArrow} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.cartImage}>
          <Image source={cartImg} />

        </TouchableOpacity>


      </View>
      <View>
        <Image
          source={{ uri: selctedProduct.image }}
          style={styles.productImage} />
      </View>

      <View style={styles.productDetails}>

        <View>
          <Text style={{ fontSize: Sizes.mm, fontWeight: 600 }}> {selctedProduct.title}</Text>


          <Text style={{ marginTop:Margins.m}}>  ₹ {selctedProduct.price}</Text>
          <Text numberOfLines={1} style={{ marginTop:Margins.m }}>
            ⭐ {selctedProduct.rating?.rate} ({selctedProduct.rating?.count})
          </Text>

          <Text style={{ marginTop:Margins.m, height: Sizes.NS }} numberOfLines={3}  >{selctedProduct.description}...</Text>

        </View>
        <View style={styles.bottomImg}>
          <Image source={nearestStore} />
          <Image source={vip} />
          <Image source={returnPloicy} />
        </View>



      </View>
      <TouchableOpacity style={{ position: 'absolute', bottom: -50, left: Margins.smallerSixteen }} onPress={() => Navigation.navigate('PlaceOrder', { selctedProduct: selctedProduct })}>
        <Image source={goToMart} />
      </TouchableOpacity>
      <View>

      </View>


    </View>


  );
};

export default ShopPage;

const styles = StyleSheet.create({
  header: {
    height: Sizes.SF,
    width: Sizes.LargeSize,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Margins.FourFourMargin,
    backgroundColor: Color.backGroundColor,
  },

  cartImage: {
    marginLeft: Margins.smallest
  },

  sizeWrapper: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    gap: 7,
    height: Sizes.smallTT,
    width: Sizes.largeTEE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizes: {
    height: Sizes.smallTT,
    width: Sizes.large,
    borderRadius: 4,
    borderWidth:Borders.m,
    backgroundColor: '#FA7189',
    borderBlockColor: '#FA7189',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Margins.smallMarginTwenty,
  },
  productDetails: {
    height: Sizes.sizeOnE,
    width: Sizes.largest,
    marginTop: Margins.smallest,
    backgroundColor: '#FFFFFF'


  },
  bottomImg: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    position: 'absolute',
    bottom: Margins.Zero,
    gap: 4
  },
  WishListContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    height: Sizes.sizeTOT,
    width: Sizes.largest,
    marginTop: Margins.smallerSixteen,
    resizeMode: 'contain',
    backgroundColor:'white'
  }
});
