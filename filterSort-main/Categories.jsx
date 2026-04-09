import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Sizes from '../styles/Sizes'
import Margins from '../styles/margin'

const Categories = ({ onSelectCategory, onSort, onOpenFilter }) => {

    const FirstImg = require('../Assets/ImageOne.png')
    const SecondImg = require('../Assets/ImageTwo.png')
    const ThirdImg = require('../Assets/ImageThree.png')
    const FourthImg = require('../Assets/ImageFour.png')
    const FifthImg = require('../Assets/ImageFive.png')
    const filterIcon = require('../Assets/filterIcon.png')
    const sortIcon = require('../Assets/sortIcon.png')

    return (
        <View>

            {/* Header */}
            <View style={styles.Home}>
                <Text style={styles.heading}>All Featured</Text>

                {/* Sort */}
                <TouchableOpacity style={styles.sortBtn} onPress={onSort}>
                    <Text>Sort</Text>
                    <Image source={sortIcon} style={styles.icon} />
                </TouchableOpacity>

                {/* Filter */}
                <TouchableOpacity onPress={onOpenFilter} style={styles.filterBtn}>
                    <Text>Filter</Text>
                    <Image source={filterIcon} style={styles.icon} />
                </TouchableOpacity>
            </View>

            {/* Categories */}
            <View style={styles.categoryContainer}>

                <TouchableOpacity onPress={() => onSelectCategory('beauty')}>
                    <Image source={FirstImg} />
                    <Text style={styles.categoryTxt}>Beauty</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onSelectCategory('fashion')}>
                    <Image source={SecondImg} />
                    <Text style={styles.categoryTxt}>Fashion</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onSelectCategory('kids')}>
                    <Image source={ThirdImg} />
                    <Text style={styles.categoryTxt}>Kids</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onSelectCategory('mens')}>
                    <Image source={FourthImg} />
                    <Text style={styles.categoryTxt}>Mens</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onSelectCategory('womens')}>
                    <Image source={FifthImg} />
                    <Text style={styles.categoryTxt}>Womens</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default Categories

const styles = StyleSheet.create({

    Home: {
        flexDirection: 'row',
        marginTop: Margins.smallMarginTwenty,
        marginHorizontal: Margins.smallerOne,
        justifyContent: 'space-between',
        alignItems: 'center'
    },

    heading: {
        fontSize: Sizes.M,
        fontWeight: '600',
        color: '#000'
    },

    sortBtn: {
        position: 'absolute',
        right: 80,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 5,
        borderRadius: 6,
        elevation: 2
    },

    filterBtn: {
        position: 'absolute',
        right: 10,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 5,
        borderRadius: 6,
        elevation: 2
    },

    icon: {
        marginLeft: 5,
        height: 14,
        width: 14
    },

    categoryContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        marginTop: Margins.smallMarginTwenty,
        marginLeft: Margins.smallest
    },

    categoryTxt: {
        marginLeft: Margins.verSmallMargin
    }
})