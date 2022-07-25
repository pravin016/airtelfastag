import React, { useState, useEffect } from 'react';

import {
    View,
    Text,
    Image,
    ImageBackground,
    SafeAreaView,
    StyleSheet,
    NativeModules,
    Platform,
    StatusBar,
    TouchableOpacity,
    Dimensions,
    FlatList,
} from 'react-native';

// import KeyboardAwareScrollView from '@pietile-native-kit/keyboard-aware-scrollview';
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import { Colors } from '../../theme/color';
import { apiURL, headers } from '../../util/Api';
import axios from 'axios';
const { height, width } = Dimensions.get('window');

console.log('tranfer_api_url', apiURL.transfer_listing)

const ProductOperationTransferList = props => {
    const [transferList, settransferList] = useState([]);
    const [ReferenceName, setReferenceName] = useState([]);

    const TransferlistApi = () => {
        axios.get(`${apiURL.transfer_listing}`, {
            headers: {
                'api-key': '16C5BB7JWYZGQ9TUV2R0CRH7P106Z8LF'
            }
        })
            .then(function (res) {
                console.log("res@@@@", res.data.data)
                settransferList(res.data.data)
            })

            .catch(function (err) {
                console.log("error%%%", err);
                alert('something is rong')
            });
    }

    const SearchTransferApi = () => {
        axios.get(`https://inv.rediansoftware.in/api/stock.picking/search?domain=[(%27name%27,%27=%27,%27${ReferenceName}%27)]`, {

            headers: {
                'api-key': '16C5BB7JWYZGQ9TUV2R0CRH7P106Z8LF'
            }
        })
            .then(function (res) {
                console.log("transfer@@@@", res.data.data)
                settransferList(res.data.data)
            })

            .catch(function (err) {
                console.log("error%%%", err);
                alert('something is rong')
            });
    }
    const navigation = props.navigation;
    const DATA = [
        {
            id: '1',
            ReferenceNumber: '0198876728190',
            CircleName: 'TL',
            transfer_date: '19/07/2022',
            status: 'xyz',
            source_location: 'Arunesh Beri',
            assigned_to: 'abcd',
            assign_fastag: '20',
            bal_fastag: '10',
            fastag_sold: '07',
            faulty_fastag: '09',
        },
        {
            id: '2',
            ReferenceNumber: '0198876728190',
            CircleName: 'TL',
            transfer_date: '19/07/2022',
            status: 'xyz',
            source_location: 'Arunesh Beri',
            assigned_to: 'abcd',
            assign_fastag: '20',
            bal_fastag: '10',
            fastag_sold: '07',
            faulty_fastag: '09',

        },
        {
            id: '3',
            ReferenceNumber: '0198876728190',
            CircleName: 'TL',
            transfer_date: '19/07/2022',
            status: 'xyz',
            source_location: 'Arunesh Beri',
            assigned_to: 'abcd',
            assign_fastag: '20',
            bal_fastag: '10',
            fastag_sold: '07',
            faulty_fastag: '09',
        },
        {
            id: '4',
            ReferenceNumber: '0198876728190',
            CircleName: 'TL',
            transfer_date: '19/07/2022',
            status: 'xyz',
            source_location: 'Arunesh Beri',
            assigned_to: 'abcd',
            assign_fastag: '20',
            bal_fastag: '10',
            fastag_sold: '07',
            faulty_fastag: '09',

        },
        {
            id: '5',
            ReferenceNumber: '0198876728190',
            CircleName: 'TL',
            transfer_date: '19/07/2022',
            status: 'xyz',
            source_location: 'Arunesh Beri',
            assigned_to: 'abcd',
            assign_fastag: '20',
            bal_fastag: '10',
            fastag_sold: '07',
            faulty_fastag: '09',
        },
        {
            id: '6',
            ReferenceNumber: '0198876728190',
            CircleName: 'TL',
            transfer_date: '19/07/2022',
            status: 'xyz',
            source_location: 'Arunesh Beri',
            assigned_to: 'abcd',
            assign_fastag: '20',
            bal_fastag: '10',
            fastag_sold: '07',
            faulty_fastag: '09',
        },
    ];
    useEffect(() => {
        TransferlistApi();

    }, [])
    const listEmptyComponent = () => {
        return (
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text>List is Empty</Text>
            </View>
        );
    };
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.bodyContent}
            onPress={() => props.navigation.navigate('CreateProductOperation')}>
            <View style={{
                marginTop: height * 0.002,

            }} >
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Reference Number: </Text>
                    <Text style={styles.bodyText}>{item.name}</Text>
                </View>

                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Circle Name:  </Text>
                    <Text style={styles.bodyText}>{ } </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Transfer Date: </Text>
                    <Text style={styles.bodyText}>{item.fastag_trnsfr_date} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Status:  </Text>
                    <Text style={styles.bodyText}>{item.state} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Source Location:  </Text>
                    <Text style={styles.bodyText}>{item.rs_user_id.name} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Assigned To:  </Text>
                    <Text style={styles.bodyText}>{ } </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Assign Fastags:  </Text>
                    <Text style={styles.bodyText}>{item.fastag_count1} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Bal Fastags:  </Text>
                    <Text style={styles.bodyText}>{item.fastag_count1} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Fastags Sold:  </Text>
                    <Text style={styles.bodyText}>{item.ft_user_count} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Faulty Fastags:  </Text>
                    <Text style={styles.bodyText}>{item.priority} </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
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
                        flexDirection: 'row', marginHorizontal: 8
                    }}>

                    <View
                        style={{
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
                            marginRight: width * 0.01
                        }}>
                        <View style={{}}>
                            <Text
                                style={{
                                    fontSize: 18,
                                    fontFamily: 'DMSans-Regular',
                                    color: '#fff',
                                    fontWeight: 'bold',
                                }}>
                                Product Operations (Transfer)
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        // onPress={() => props.navigation.navigate('')}
                        style={{
                            height: height * 0.08,
                            backgroundColor: Colors.PRIMARY_1,
                            justifyContent: 'center',
                            paddingHorizontal: width * 0.048,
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
                            + Create
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={{ marginBottom: 3, margin: 10 }}>
                    <Text style={styles.redText}>Search Tranfer by
                        Reference Number</Text>
                    <View style={{ flexDirection: 'row' }}>
                        <TextInput
                            style={styles.textinput}
                            placeholder="Enter the Reference Number"
                            placeholderTextColor="gray"
                            onChangeText={ReferenceName => setReferenceName(ReferenceName)}
                        />

                        <TouchableOpacity
                            onPress={SearchTransferApi}
                            style={{
                                width: width * 0.265,
                                height: height * 0.0681,
                                backgroundColor: Colors.PRIMARY_1,
                                justifyContent: 'center',
                                paddingHorizontal: width * 0.052,
                                borderRadius: 12,
                                margin: 3,
                                marginTop: 4.5,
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
                                    textAlign: 'center',

                                }}>
                                Go
                            </Text>
                        </TouchableOpacity>
                    </View>

                </View>
                <View
                    style={{
                        marginHorizontal: width * 0.02,
                    }}>
                    <View
                        style={{
                            width: width * 0.96,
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
                            marginTop: height * 0.01,
                        }}>

                        <Text
                            style={{
                                fontSize: 18,
                                fontFamily: 'DMSans-Regular',
                                color: '#fff',
                                fontWeight: 'bold',
                                textAlign: 'center'
                            }}>
                            Transfer Details of Last 10 Transactions
                        </Text>
                    </View>
                </View>
                <View style={{ marginTop: 7 }}>
                    <FlatList
                        data={transferList}
                        key={'-'}
                        // numColumns={1}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                    // ListEmptyComponent={() => listEmptyComponent()}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};
export default ProductOperationTransferList;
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
        height: height * 0.07,
        width: '68%',
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 8,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        margin: 3.5,
        textAlign: 'center'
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
        marginVertical: height * 0.014,
        paddingVertical: height * 0.02
    },
    bodyText: {
        color: Colors.PRIMARY_1,
        fontSize: 16,
        fontWeight: '600',
    },
    bodyTextContainer: {
        flexDirection: 'row',
        marginHorizontal: width * 0.06
    },
    gndrIcon: { height: height * 0.1, width: width * 0.19 },

});
