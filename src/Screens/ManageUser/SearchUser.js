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
    Modal,
    Pressable,
} from 'react-native';

// import KeyboardAwareScrollView from '@pietile-native-kit/keyboard-aware-scrollview';
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import { Colors } from '../../theme/color';
import { apiURL } from '../../util/Api';
import axios from 'axios';

import RadioForm, {
    RadioButton,
    RadioButtonInput,
    RadioButtonLabel,
} from 'react-native-simple-radio-button';

const { height, width } = Dimensions.get('window');

var radio_props = [
    { label: 'Employee', value: 0 },
    { label: 'Promoter', value: 1 },

];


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


    },

];
const SearchUser = props => {
    const [modalVisible, setModalVisible] = useState(false);
    const [userList, setuserList] = useState([]);

    const navigation = props.navigation;
    const radioBtn = value => {
        if (value == 0) {
            console.log(0, value);

        } else {
            console.log(1, value);
        }
    };
    // const CreateUser = (value) => {
    //     if (value == 0){
    //         console.log("00000", value)
    //         navigation.navigate('CreateUserEmployee');

    //     } else if(value !== 0){
    //         console.log("11111", value)

    //         navigation.navigate('CreateUserPromoter');
    //     }
    // }
    const UserList = () => {
        axios.get(`${apiURL.user_listing}`, {
            headers: {
                'api-key': '16C5BB7JWYZGQ9TUV2R0CRH7P106Z8LF'
            }
        })
            .then(function (res) {
                console.log("userlist####", res.data.data)
                setuserList(res.data.data)
            })

            .catch(function (err) {
                console.log("error%%%", err);
                alert('something is rong')
            });
    }
    useEffect(() => {
        UserList();

    }, [])
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.bodyContent}
            onPress={() => props.navigation.navigate('')}>
            <View style={{
                marginTop: height * 0.0015,

            }} >
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Reference Number: </Text>
                    <Text style={styles.bodyText}>{item.ReferenceNumber}</Text>
                </View>

                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Circle Name:  </Text>
                    <Text style={styles.bodyText}>{item.CircleName} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Transfer Date: </Text>
                    <Text style={styles.bodyText}>{item.transfer_date} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Login:  </Text>
                    <Text style={styles.bodyText}>{item.login} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Source Location:  </Text>
                    <Text style={styles.bodyText}>{item.source_location} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Assigned To:  </Text>
                    <Text style={styles.bodyText}>{item.assigned_to} </Text>
                </View>
                <View style={styles.bodyTextContainer}>
                    <Text style={styles.bodyText}>Assign Fastags:  </Text>
                    <Text style={styles.bodyText}>{item.assign_fastag} </Text>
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
                            width: width * 0.14,
                            height: height * 0.057,
                            marginTop: 2.6,

                        }}
                        source={require('../../assets/icons/blackmenu.png')}
                    />
                </TouchableOpacity>
                <Image
                    style={{
                        width: width * 0.2,
                        height: height * 0.1,
                        marginLeft: width * 0.04,
                        marginTop: height * -0.014,
                    }}
                    source={require('../../assets/icons/minilogo.png')}
                />
                <Image
                    style={{
                        width: width * 0.11,
                        height: height * 0.058,
                        marginLeft: width * 0.04,
                        marginTop: 5,
                    }}
                    source={require('../../assets/icons/off.png')}
                />

            </View>
            <ScrollView>
                <View
                    style={{
                        flexDirection: 'row', marginHorizontal: 8, marginBottom: height * 0.023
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
                                Manage Users  {">"} Search User
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        onPress={() => setModalVisible(true)}
                        style={{
                            height: height * 0.08,
                            backgroundColor: Colors.PRIMARY_1,
                            justifyContent: 'center',
                            paddingHorizontal: width * 0.051,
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
                <View>
                    <RadioForm
                        radio_props={radio_props}
                        initial={0}
                        formHorizontal={true}
                        labelHorizontal={true}
                        buttonColor="gray"
                        animation={true}
                        buttonSize={10}
                        buttonOuterSize={22}
                        selectedButtonColor={Colors.PRIMARY_1}
                        labelStyle={styles.radioLabel}
                        style={styles.radiostyle}
                        onPress={value => radioBtn(value)}
                    />
                </View>
                <View style={{ justifyContent: 'center', flexDirection: 'row' }}>
                    <TextInput
                        style={styles.textinput_view}
                        placeholder="LAPU Number"
                        placeholderTextColor="gray"
                    />
                </View>
                <TouchableOpacity
                    style={styles.lowerbox}
                    onPress={() => navigation.navigate('UserEmployee')}>
                    <Text style={styles.logtext}>Search</Text>

                </TouchableOpacity>
                <View style={{ marginTop: 7 }}>
                    <FlatList
                        data={userList}
                        key={'-'}
                        // numColumns={1}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                    // ListEmptyComponent={() => listEmptyComponent()}
                    />
                </View>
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
                        <View>
                            <RadioForm
                                radio_props={radio_props}
                                initial={0}
                                formHorizontal={false}
                                labelHorizontal={true}
                                buttonColor="gray"
                                animation={true}
                                buttonSize={10}
                                buttonOuterSize={22}
                                selectedButtonColor={Colors.PRIMARY_1}
                                labelStyle={styles.radioLabel}
                                style={styles.radiostyle}
                                onPress={value => radioBtn(value)}
                            />
                        </View>
                        <Pressable
                            style={[styles.button, styles.buttonClose]}
                            onPress={() =>
                                setModalVisible(!modalVisible)
                            }
                        >
                            <Text style={styles.modalbtn_text}>Ok</Text>
                        </Pressable>
                    </View>
                </Modal>
            </ScrollView>
        </SafeAreaView>
    );
};
export default SearchUser;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    lowerbox: {
        height: height * 0.07,
        width: '92%',
        backgroundColor: Colors.BUTTON_COLOR,
        alignSelf: 'center',
        borderRadius: 12,
        right: width * 0.004,
    },
    logtext: {
        textAlign: 'center',
        color: 'white',
        fontFamily: 'DMSans-Regular',
        fontSize: 20,
        top: 12,
        letterSpacing: 0.2
    },
    textinput_view: {
        height: height * 0.07,
        width: '92%',
        borderWidth: 1.5,
        borderRadius: 12,
        color: 'black',
        padding: 8,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        paddingLeft: 30,
        textAlign: 'center',
        letterSpacing: 0.2,
        fontSize: 15,
        right: width * 0.004,
        marginVertical: height * 0.01
    },
    searchbg: {
        backgroundColor: '#fff',
        height: height * 0.105,
        paddingTop: height * 0.0145,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15
    },
    search: {
        height: height * 0.06,
        width: width * 0.95,
        borderRadius: 12,
        marginHorizontal: width * 0.024,
        top: height * 0.016,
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
        marginHorizontal: width * 0.005,
    },
    radiostyle: {
        justifyContent: 'space-around',
        textAlign: 'center',
        marginVertical: height * 0.01,
        marginHorizontal: width * 0.08,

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
    modalText: {
        marginBottom: 10,
        marginTop: height * 0.02,
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 19,
        color: 'black',
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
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
        top: 130,
        height: height * 0.285,
    },
    buttonClose: {
        height: height * 0.062,
        width: '30%',
        backgroundColor: Colors.BUTTON_COLOR,
        borderRadius: 12,
        marginTop: height * 0.024,

    },
    modalbtn_text: {
        textAlign: 'center',
        color: 'white',
        fontFamily: 'DMSans-Regular',
        fontSize: 20,
        padding: 8,
    },
});
