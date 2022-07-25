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
import { Dropdown } from 'react-native-element-dropdown';

import RadioForm, {
    RadioButton,
    RadioButtonInput,
    RadioButtonLabel,
} from 'react-native-simple-radio-button';

const { height, width } = Dimensions.get('window');
const enterprisedata = [
    { label: 'Abcd', value: '1' },
    { label: 'xyz', value: '2' },
    { label: 'pqs', value: '3' },
    { label: 'abcd', value: '4' },
    { label: 'abc', value: '5' },
];
const circleManagerdata = [
    { label: 'EM', value: '1' },
    { label: 'CM', value: '2' },
    { label: 'TL', value: '3' },
    { label: 'DL', value: '4' },
];
var radio_props = [
    { label: 'Employee', value: 0 },

];
const radioBtn = value => {
    if (value == 0) {
        console.log(0, value);
    } else {
        console.log(1, value);
    }
};
const UserEmployee = props => {
    const navigation = props.navigation;
    const [EnterpriseManager, setEnterpriseManager] = useState(null);
    const [CircleManager, setCircleManager] = useState(null);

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
                        width: width * 0.2,
                        height: height * 0.1,
                        marginLeft: width * 0.04,
                        marginTop: height * -0.014,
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
                        marginHorizontal: width * 0.025,
                    }}>

                    <View
                        style={{
                            width: width * 0.95,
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
                        }}>
                        <View style={{}}>

                            <Text
                                style={{
                                    fontSize: 18,
                                    fontFamily: 'DMSans-Regular',
                                    color: '#fff',
                                    fontWeight: 'bold',
                                }}>
                                Manage Users  {">"} User (Employee)
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={{ margin: 10 }}>

                    <View style={{ flexDirection: 'row', marginBottom: 3 }}>
                        <View style={{ width: 208 }}>

                            <Text
                                style={styles.textinput}>
                                Arunesh Beri
                            </Text>
                            <Text
                                style={styles.textinput}>
                                9870629037
                            </Text>
                        </View>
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
                    <View style={{ flexDirection: 'row' }}>
                        <Text
                            style={styles.shortinputtext}
                        >
                            Pavan Verma
                        </Text>
                        <Text
                            style={styles.shortinputtext}
                        >
                            DL
                        </Text>
                    </View>
                </View>
                <View
                    style={{
                        marginHorizontal: width * 0.025,
                    }}>
                    <View
                        style={{
                            width: width * 0.95,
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
                        }}>
                        <View style={{}}>

                            <Text
                                style={{
                                    fontSize: 18,
                                    fontFamily: 'DMSans-Regular',
                                    color: '#fff',
                                    fontWeight: 'bold',
                                }}>
                                Employee Details
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={{ margin: 10 }}>
                    <View style={{ flexDirection: 'row' }}>
                        <Text
                            style={styles.shortinputtext}
                        >EMP828
                        </Text>
                        <Text
                            style={styles.shortinputtext}
                        >arunesh@airtel.com

                        </Text>
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 1.5 }}>

                        <Text
                            style={styles.shortinputtext}
                        >TL
                        </Text>
                        <Text
                            style={styles.shortinputtext}
                        >L1
                        </Text>
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 1.5 }}>
                        <Text
                            style={styles.shortinputtext}
                        >DL
                        </Text>
                        <Text
                            style={styles.shortinputtext}
                        >110048
                        </Text>

                    </View>

                    <Text
                        style={styles.textinput_view}
                    >
                        ABC Pvt Ltd
                    </Text>

                </View>
                <View style={{ flexDirection: 'row', margin: 15, justifyContent: 'center' }}>
                    <TouchableOpacity
                        style={styles.shortlowerbtn}
                        onPress={() => navigation.navigate('SearchUser')}>
                        <Text style={styles.logtext}>Back</Text>
                    </TouchableOpacity>
                 
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};
export default UserEmployee;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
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
        padding: 14,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        paddingLeft: 30,
        textAlign: 'center',
        margin: 3,
        marginTop: 4.5,
        fontSize: 16
    },
    textinput: {
        height: height * 0.07,
        width: '100%',
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 14,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        margin: 3.5,
        textAlign: 'center',
        fontSize: 16,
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
        paddingTop: 43
    },
    dropdown: {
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
    shortinputtext: {
        height: height * 0.07,
        width: '48.4%',
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 14,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        margin: 2.5,
        textAlign: 'center',
        fontSize: 16,

    }

});
