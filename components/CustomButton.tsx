import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CustomButton({buttonText} : {buttonText: string}) {
    
    // changingText is the variable that will change
    // setChangingText is the function that will update changingText
    const [changingText, setChangingText] = useState('this text should change');
    

    // this function is going to be added to the touchableOpacity component so that we can change the test 
    function onPress(){

        setChangingText("the text has changed");
    }
    
    
    return (  
    <View>
    <Text style={styles.upperText}>{changingText}</Text>
    <TouchableOpacity onPress={onPress}>
        <View style= {styles.container}>
            <Text style={styles.inButtonText}> {buttonText}</Text>
        </View>
    </TouchableOpacity>
    </View>

    )
}


const styles = StyleSheet.create({
    upperText: {
        fontSize: 30,
        textAlign: 'center',
        paddingBottom: 10,
    },
    
    container: {
        borderColor:'black', 
        borderWidth: 5,
        borderRadius: 20,
        shadowColor: 'black',
        shadowOpacity: 0.8,
        shadowOffset: { width: 2, height: 4 }, // Offset for shadow to create depth
        shadowRadius: 5,

    },
    inButtonText: {
        fontSize: 20,
        color: 'black',
        textAlign: 'center',

    }
}) 


