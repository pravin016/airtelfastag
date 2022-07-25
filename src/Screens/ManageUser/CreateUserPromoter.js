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

];
const circleManagerdata = [
    { label: 'EM', value: '1' },
    { label: 'CM', value: '2' },
    { label: 'TL', value: '3' },
    { label: 'DL', value: '4' },

];
var radio_props = [
    { label: 'Employee', value: 0 },
    { label: 'Promoter', value: 1 },

];
const radioBtn = value => {
    if (value == 0) {
        console.log(0, value);
    } else {
        console.log(1, value);
    }
};
const CreateUserPromoter = props => {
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
                                Manage Users  {">"} Create User (Promoter)
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={{ margin: 10 }}>

                    <View style={{ flexDirection: 'row', marginBottom: 3 }}>
                        <View style={{ width: 208 }}>
                            <TextInput
                                style={styles.textinput}
                                placeholder="Employee/Promoter Name"
                                placeholderTextColor="gray"
                            />
                            <TextInput
                                style={styles.textinput}
                                placeholder="LAPU Number"
                                placeholderTextColor="gray"
                            />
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
                        <Dropdown
                            style={styles.dropdown}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={enterprisedata}
                            search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder="Enterprise Manager"
                            searchPlaceholder="Search..."
                            value={EnterpriseManager}
                            onChange={item => {
                                setEnterpriseManager(item.EnterpriseManager);
                            }}

                        />
                        <Dropdown
                            style={styles.dropdown}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={circleManagerdata}
                            search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder="Circle Manager"
                            searchPlaceholder="Search..."
                            value={CircleManager}
                            onChange={item => {
                                setCircleManager(item.CircleManager);
                            }}

                        />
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
                                Add User Details

                            </Text>
                        </View>
                    </View>
                </View>
                <View style={{ margin: 10 }}>
                    <View style={{ flexDirection: 'row' }}>
                        <TextInput
                            style={styles.shortinputtext}
                            placeholder="Employee ID"
                            placeholderTextColor="gray"
                        />
                        <TextInput
                            style={styles.shortinputtext}

                            placeholder="Mobile Number"
                            placeholderTextColor="gray"
                        />
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 1.5 }}>

                        <TextInput
                            style={styles.shortinputtext}
                            placeholder="Toll Name"
                            placeholderTextColor="gray"
                        />
                        <TextInput
                            style={styles.shortinputtext}

                            placeholder="Project"
                            placeholderTextColor="gray"
                        />
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 1.5 }}>
                        <TextInput
                            style={styles.shortinputtext}
                            placeholder="Work City"
                            placeholderTextColor="gray"
                        />
                        <TextInput
                            style={styles.shortinputtext}

                            placeholder="Agency Name"
                            placeholderTextColor="gray"
                        />
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 1.5 }}>
                        <TextInput
                            style={styles.shortinputtext}
                            placeholder="Team Leader"
                            placeholderTextColor="gray"
                        />
                        <TextInput
                            style={styles.shortinputtext}

                            placeholder="Circle Name"
                            placeholderTextColor="gray"
                        />
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 1.5 }}>
                        <TextInput
                            style={styles.shortinputtext}
                            placeholder="DOJ (DD/MM/YYYY)"
                            placeholderTextColor="gray"
                        />
                        <TextInput
                            style={styles.shortinputtext}

                            placeholder="Designation"
                            placeholderTextColor="gray"
                        />
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 1.5 }}>
                        <TextInput
                            style={styles.pincodeinput}
                            placeholder="Pin Code"
                            placeholderTextColor="gray"
                        />
                        <TextInput
                            style={styles.addressinput}
                            placeholder="Office Address"
                            placeholderTextColor="gray"
                        />
                    </View>

                </View>
                <View style={{ flexDirection: 'row', margin: 15, justifyContent: 'center' }}>
                    <TouchableOpacity
                        style={styles.shortlowerbtn}
                        onPress={() => navigation.navigate('Home')}>
                        <Text style={styles.logtext}>Submit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.shortlowerbtn}
                        onPress={() => navigation.navigate('Home')}>
                        <Text style={styles.logtext}>Reset</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};
export default CreateUserPromoter;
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
    addressinput: {
        height: height * 0.07,
        width: '65%',
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 8,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        textAlign: 'center',
        margin: 3,

    },
    textinput: {
        height: height * 0.07,
        width: '100%',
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
        padding: 8,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        margin: 2.5,
        textAlign: 'center'
    },
    pincodeinput: {
        height: height * 0.07,
        width: '31.5%',
        borderWidth: 2,
        borderRadius: 12,
        color: 'black',
        padding: 6,
        backgroundColor: '#fff',
        borderColor: Colors.PRIMARY_1,
        margin: 2.5,
        textAlign: 'center'
    }

});
