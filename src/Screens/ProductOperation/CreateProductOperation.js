import React, { useState, useEffect } from 'react';

import {
    View,
    Text,
    Image,
    SafeAreaView,
    StyleSheet,
    StatusBar,
    TouchableOpacity,
    Dimensions,
    FlatList,
    Modal,
    Pressable,
} from 'react-native';

// import KeyboardAwareScrollView from '@pietile-native-kit/keyboard-aware-scrollview';
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import { Dropdown } from 'react-native-element-dropdown';
import { Colors } from '../../theme/color';
const { height, width } = Dimensions.get('window');

const categorydata = [
    { label: 'Abcd', value: '1' },
    { label: 'xyz', value: '2' },
    { label: 'pqs', value: '3' },

];
const circleManagerdata = [
    { label: 'EM', value: '1' },
    { label: 'CM', value: '2' },
    { label: 'TL', value: '3' },
    { label: 'DL', value: '4' },
];
const tagClassdata = [
    { label: 'bbbbb', value: '1' },
    { label: 'nnnnn', value: '2' },
    { label: 'kkkkk', value: '3' },
    { label: 'lllll', value: '4' },
];

const CreateProductOperation = props => {

    const navigation = props.navigation;
    const [category, setcategory] = useState("");
    const [CircleManager, setCircleManager] = useState("");
    const [tagClass, settagClass] = useState("");
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={Colors.PRIMARY_1} barStyle="light-content" />
            <View
                style={styles.searchbg}>
                <TouchableOpacity onPress={() => navigation.openDrawer()}>
                    <Image
                        style={{
                            width: width * 0.127,
                            height: height * 0.0733,
                        }}
                        source={require('../../assets/icons/blackmenu.png')}
                    />
                </TouchableOpacity>
                <Image
                    style={{
                        width: width * 0.115,
                        height: height * 0.061,
                        marginLeft: width * 0.04,
                        marginTop: 5,
                    }}
                    source={require('../../assets/icons/minilogo.png')}
                />
                <Image
                    style={{
                        width: width * 0.115,
                        height: height * 0.061,
                        marginLeft: width * 0.04,
                        marginTop: 5,
                    }}
                    source={require('../../assets/icons/off.png')}
                />

            </View>
            <ScrollView>
                <View
                    style={{
                        flexDirection: 'row', marginHorizontal: 8, marginBottom: height * 0.02
                    }}>

                    <View
                        style={{
                            width: width * 0.61,
                            height: height * 0.08,
                            backgroundColor: Colors.PRIMARY_1,
                            justifyContent: 'center',
                            padding: width * 0.028,
                            shadowColor: 'gray',
                            shadowOffset: {
                                width: 0,
                                height: 2,
                            },
                            shadowOpacity: 0,
                            shadowRadius: 4,
                            elevation: 10,
                            borderRadius: 10,
                            marginRight: width * 0.02
                        }}>
                        <View style={{}}>
                            <Text
                                style={{
                                    fontSize: 18,
                                    fontFamily: 'DMSans-Regular',
                                    color: '#fff',
                                    fontWeight: 'bold',
                                }}>
                                Product Operations
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity style={{
                        width: width * 0.329,
                        height: height * 0.08,
                        backgroundColor: Colors.PRIMARY_1,
                        justifyContent: 'center',
                        paddingHorizontal: width * 0.052,
                        borderRadius: 12,
                        shadowColor: 'gray',
                        shadowOffset: {
                            width: 0,
                            height: 2,
                        },
                        shadowOpacity: 0,
                        shadowRadius: 4,

                    }}>
                        <Text
                            style={{
                                fontSize: 18,
                                fontFamily: 'DMSans-Regular',
                                color: '#fff',
                                fontWeight: 'bold',
                                textAlign: 'center'
                            }}>
                            View
                        </Text>
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: -4 }}>
                    <View style={styles.bodyTextContainer}>
                        <Text style={styles.bodyText}>Operations Type : </Text>
                        <Text style={styles.bodyText}>APB Delivery Orders</Text>
                    </View>

                    <View style={styles.bodyTextContainer}>
                        <Text style={styles.bodyText}>Source Location : </Text>
                        <Text style={styles.bodyText}>Arunesh Beri </Text>
                    </View>
                    <View style={styles.bodyTextContainer}>
                        <Text style={styles.bodyText}>Scheduled Date : </Text>
                        <Text style={styles.bodyText}>16 July 2022 </Text>
                    </View>
                    <View style={styles.bodyTextContainer}>
                        <Text style={styles.bodyText}>Available Categories :  </Text>
                        <Dropdown
                            style={styles.dropdown}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={categorydata}
                            search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder="Select"
                            searchPlaceholder="Search..."
                            value={category}
                            onChange={item => {
                                setcategory(item.category);
                            }}

                        />
                    </View>
                    <View style={styles.bodyTextContainer}>
                        <Text style={styles.bodyText}>Category Count : </Text>
                        <Text style={styles.bodyText}>40</Text>
                    </View>
                    <View style={styles.bodyTextContainer}>
                        <Text style={styles.bodyText}>Filter / Sequence Transfer : </Text>
                        <Text style={styles.bodyText}>?</Text>
                    </View>
                    <View style={styles.bodyTextContainer}>
                        <View style={{ width: 182.8 }}>
                            <Text style={styles.bodyText}>From Sequence</Text>
                            <TextInput
                                style={styles.textinput}
                                placeholder="From"
                                placeholderTextColor="gray"
                            />
                        </View>

                        <View style={{ width: 182.8 }}>
                            <Text style={styles.bodyText}>To Sequence</Text>
                            <TextInput
                                style={styles.textinput}
                                placeholder="To"
                                placeholderTextColor="gray"
                            />
                        </View>
                    </View>
                    <View style={styles.bodyTextContainer}>
                        <View style={{ width: 182.8 }}>
                            <Text style={styles.bodyText}>Select Circle</Text>
                            <Dropdown
                                style={styles.textinput}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                inputSearchStyle={styles.inputSearchStyle}
                                iconStyle={styles.iconStyle}
                                data={circleManagerdata}
                                search
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder="Select"
                                searchPlaceholder="Search..."
                                value={CircleManager}
                                onChange={item => {
                                    setCircleManager(item.CircleManager);
                                }}
                            />
                        </View>
                        <View style={{ width: 182.8 }}>
                            <Text style={styles.bodyText}>Enter Mobile No</Text>
                            <TextInput
                                style={styles.textinput}
                                placeholder="Mobile Number"
                                placeholderTextColor="gray"
                                keyboardType='phone-pad'
                            />
                        </View>
                    </View>
                    <View style={styles.bodyTextContainer}>
                        <View style={{ width: 182.8 }}>
                            <Text style={styles.bodyText}>Select Tag Class</Text>
                            <Dropdown
                                style={styles.textinput}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                inputSearchStyle={styles.inputSearchStyle}
                                iconStyle={styles.iconStyle}
                                data={tagClassdata}
                                search
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder="Select"
                                searchPlaceholder="Search..."
                                value={tagClass}
                                onChange={item => {
                                    settagClass(item.tagClass);
                                }}
                            />
                        </View>
                        <View style={{ width: 182.8 }}>
                            <Text style={styles.bodyText}>Office Address:</Text>
                            <TextInput
                                style={styles.textinput}
                                placeholder="Address here"
                                placeholderTextColor="gray"
                            />
                        </View>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', margin: 15, justifyContent: 'center', marginTop: height * 0.028 }}>
                    <TouchableOpacity
                        style={styles.shortlowerbtn}
                        onPress={() => setModalVisible(true)}
                    >
                        <Text style={styles.logtext}>Submit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.shortlowerbtn}
                        onPress={() => navigation.navigate('ProductOperationTransferList')}>
                        <Text style={styles.logtext}>Discard</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    Alert.alert("Modal has been closed.");
                    setModalVisible(!modalVisible);
                }}
            >
                <View style={styles.modalView}>
                    <Text style={styles.modalText}>The record has been modified, your changes will be discarded.</Text>
                    <Text style={styles.modalText}>Do you want to proceed?</Text>
                    <View style={{ flexDirection: 'row' }}>

                        <Pressable
                            style={[styles.button, styles.buttonClose]}
                            onPress={() => setModalVisible(!modalVisible)}
                        >
                            <Text style={styles.textStyle}>Save</Text>
                        </Pressable>
                        <Pressable
                            style={[styles.button, styles.buttonClose]}
                            onPress={() => setModalVisible(!modalVisible)}
                        >
                            <Text style={styles.textStyle}>Cancel</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};
export default CreateProductOperation;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    redText: {
        color: Colors.PRIMARY_1,
        fontWeight: '700',
        fontSize: 16,
        textAlign: 'center',
    },
    shortlowerbtn: {
        height: height * 0.07,
        width: '45%',
        backgroundColor: Colors.BUTTON_COLOR,
        borderRadius: 12,
        marginTop: -11,
        marginBottom: 15,
        margin: 5
    },
    logtext: {
        textAlign: 'center',
        color: 'white',
        fontFamily: 'DMSans-Regular',
        fontSize: 20,
        top: 12,
    },
    textinput_view: {
        height: height * 0.07,
        width: '98.1%',
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 8,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        paddingLeft: 30,
        textAlign: 'center',
        margin: 3,
        marginTop: 4.5,

    },
    textinput: {
        height: height * 0.064,
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 8,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        margin: 2,
        textAlign: 'center',
    },
    searchbg: {
        backgroundColor: '#fff',
        height: height * 0.105,
        paddingTop: height * 0.0145,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15
    },

    home_top_text: {
        fontSize: 18,
        color: 'white',
        top: height * 0.012,
        marginHorizontal: width * 0.05,
    },
    radioLabel: {
        fontSize: 17,
        fontWeight: '500',
        color: 'black',
        marginHorizontal: width * 0.012,

    },
    radiostyle: {
        textAlign: 'center',
        borderWidth: 1,
        borderColor: Colors.PRIMARY_1,
        width: width * 0.38,
        padding: 18,
        borderRadius: 12,
        margin: 3.2,
        marginLeft: width * 0.028,
        paddingTop: 26
    },
    dropdown: {
        height: height * 0.06,

        width: '49%',
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 8,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        margin: 1,
        textAlign: 'center',
        marginLeft: -3
    },
    shortinputtext: {
        height: height * 0.07,
        width: '48.4%',
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 8,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        margin: 2.5,
        textAlign: 'center'
    },

    bodyContent: {
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.7,
        shadowRadius: 8,
        justifyContent: 'space-between',
        backgroundColor: '#ECF0F1',
        marginVertical: height * 0.01,
        height: height * 0.14,

    },

    bodyText: {
        color: Colors.PRIMARY_1,
        fontSize: 18,
        fontWeight: '600',
        padding: 3

    },
    bodyTextContainer: {
        flexDirection: 'row',
        marginHorizontal: width * 0.035,
        marginVertical: height * 0.005
    },
    gndrIcon: { height: height * 0.1, width: width * 0.19 },
    modalText: {
        marginBottom: 10,
        textAlign: 'center',
        fontSize: 19,
        color: Colors.WHITE_TEXT_COLOR,
        marginTop: height * 0.005
    },
    modalView: {
        margin: 20,
        backgroundColor: Colors.PRIMARY_1,
        borderRadius: 12,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 1,
            height: 4,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        top: 200,
    },
    buttonClose: {
        height: height * 0.062,
        width: width * 0.3,
        backgroundColor: Colors.WHITE_BUTTON_COLOR,
        borderRadius: 12,
        marginTop: height * 0.024,
        marginHorizontal: width * 0.015,
    },
    textStyle: {
        textAlign: 'center',
        color: Colors.BLACK_TEXT_COLOR,
        fontFamily: 'DMSans-Regular',
        fontSize: 20,
        padding: 8,
        fontWeight: 'bold'
    },

});
