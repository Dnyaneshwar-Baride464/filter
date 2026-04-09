import {
  Image,
  StyleSheet,
  TextInput,
  View,
  TouchableOpacity,
  Text,
  FlatList
} from 'react-native'

import React, { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Header from '../Component/Header'
import Sizes from '../styles/Sizes'
import Margins from '../styles/margin'
import Boldness from '../styles/Boldness'
import Categories from '../Component/Categories'
import axios from 'axios'
import Padding from '../styles/Padding'
import LoadingPage from '../Component/LoadingPage'
import NoDataFound from '../Component/NoDataFound'

const Home = () => {

  const Navigation = useNavigation()
  const mike = require('../Assets/mike.png')
  const [products, setProducts] = useState([])
  const [displayData, setDisplayData] = useState([])
  const [searchProduct, setSearchProduct] = useState('')
  const [loading, setLoading] = useState(true)
  const [refresh, setRefresh] = useState(false)
  const [sortOrder, setSortOrder] = useState(null)

  //  Fetch Data
 
  const getData = async () => {
    try {
      setLoading(true)
      const result = await axios.get(
        'https://699c3665110b5b738cc20669.mockapi.io/api/todo/users'
      )
      setProducts(result.data)
      setDisplayData(result.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  //  Search
  const handleSearch = (query) => {
    setSearchProduct(query)

    const filtered = products.filter(item =>
      item.title?.toLowerCase().includes(query.toLowerCase())
    )

    setDisplayData(filtered)
  }

  //  Category Filter
  const handleCategory = (category) => {
    const filtered = products.filter(item =>
      item.category?.toLowerCase() === category.toLowerCase()
    )

    setDisplayData(filtered)
  }

  //  Sort
  const handleSort = () => {
    let sorted = [...displayData]

    if (sortOrder === 'low') {
      sorted.sort((a, b) => b.price - a.price)
      setSortOrder('high')
    } else {
      sorted.sort((a, b) => a.price - b.price)
      setSortOrder('low')
    }

    setDisplayData(sorted)
  }

  // Refresh
  const handleRefresh = async () => {
    setRefresh(true)
    await getData()
    setRefresh(false)
  }

  // Product Card
  const renderProducts = ({ item }) => (
    <TouchableOpacity
      style={styles.cart}
      onPress={() =>
        Navigation.navigate('ShopPage', { selctedProduct: item })
      }
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />

      <Text numberOfLines={1} style={styles.title}>
        {item.title}
      </Text>

      <Text numberOfLines={2} style={styles.description}>
        {item.description}
      </Text>

      <Text style={styles.price}>₹ {item.price}</Text>

      <Text style={styles.rating}>
        ⭐ {item.rating?.rate} ({item.rating?.count})
      </Text>
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>

      <Header />

      {/* Search */}
      <View style={styles.subContainer}>
        <TextInput
          style={styles.SearchInput}
          placeholder="Search Products"
          value={searchProduct}
          onChangeText={handleSearch}
        />

        <Ionicons name="search-outline" size={20} style={styles.searchIcon} />

        <TouchableOpacity>
          <Image source={mike} style={styles.mike} />
        </TouchableOpacity>
      </View>

      {/*  Categories */}
      <Categories
        onSelectCategory={handleCategory}
        onSort={handleSort}
      />

      {/*  Product List */}
      {loading ? (
        <LoadingPage />
      ) : displayData.length === 0 ? (
        <NoDataFound />
      ) : (
        <FlatList
          data={displayData}
          renderItem={renderProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: Padding.m }}
          onRefresh={handleRefresh}
          refreshing={refresh}
        />
      )}

    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginBottom: Margins.marginTSevenT,
  },

  subContainer: {
    marginTop: Margins.smallerSixteen,
    alignItems: 'center'
  },

  SearchInput: {

    height: Sizes.middle,
    width: '90%',
    borderRadius: 6,
    paddingLeft: Padding.l,
    backgroundColor: '#FFFFFF',
    elevation: 3,
  },

  searchIcon: {
    position: 'absolute',
    left: Margins.smallest,
    top: Margins.smallTen
  },

  mike: {
    position: 'absolute',
    left: Margins.marginOForty,
    top: Margins.ThirtyONegt
  },

  cart: {
    marginTop: Margins.smallerSixteen,
    flex: 1,
    marginLeft: Margins.smallerSixteen,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 2,
    height: Sizes.LargeTZF,
    width: Sizes.laegerOST,
    marginBottom: Margins.smallTen
  },

  productImage: {
    height: Sizes.SizeONS,
    width: Sizes.laegerOST,
    resizeMode: 'contain'
  },

  title: {
    fontSize: Sizes.s,
    marginTop: Margins.smallTen,
    fontWeight: Boldness.XL
  },

  price: {
    fontWeight: 'bold',
  },

  description: {
    marginTop: Margins.s
  }
})