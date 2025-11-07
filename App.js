import React from 'react';
import {Text, Image, View, Button, StyleSheet} from 'react-native';


//class based component App class nilam jeta extend korse React.Component theke
export default class App extends React.Component {

  clickme() {
    alert("Hello,I am here!");
  }
  render() { //render methoid
    return (
      <View style={styles.container}>
        <Image source={{uri:'https://www.google.com/url?sa=i&url=https%3A%2F%2Fmedium.com%2F%40emre.deniz%2Freact-native-making-api-calls-1d5ce5172245&psig=AOvVaw3Qq-_MpxWyyhOn-VLxBsjh&ust=1762613272227000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCNCAyKGm4JADFQAAAAAdAAAAABAL'}}
           
        style={{width:200, height:200,borderRadius:30,borderColor:'red',borderWidth:5,marginBottom:20}}

        />
        <Button title="Click Me" onPress={this.clickme} color="#841584"></Button>

        <Text style={styles.txtdesign}>Hello World!</Text>
        <Text style={styles.showoff}>This is my first React Native App.</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f2f2',
    height:300,
    flex:1,
    alignItems:'center',
    justifyContent:'center',
  },
  txtdesign: {
    color: 'black',
    fontSize:20,
    fontWeight:'bold'
  },
  showoff:{
    color:'black',
    fontSize:16,
    marginTop:10,
  }
})
  