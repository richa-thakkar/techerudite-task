import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { TextInput, Button, Text, Title, IconButton } from 'react-native-paper';
// import Icon from 'react-native-vector-icons/FontAwesome';
import { FontAwesomeIcon, type Props as FontAwesomeIconProps } from '@fortawesome/react-native-fontawesome'
import { faGoogle , faFacebook , faApple } from '@fortawesome/free-brands-svg-icons';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';





type Props = {
  navigation: any;
};

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [secureText, setSecureText] = useState(true);



  const doLogin = async () => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password;

    // Validations
    if (!trimmedEmail || !trimmedPassword) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    if (trimmedEmail !== 'testpracticaluser001@mailinator.com' || trimmedPassword !== 'Test@123') {
      Alert.alert('Error', 'Invalid credentials.');
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('email', trimmedEmail);
      fd.append('password', trimmedPassword);

      const res = await fetch(
        'https://techeruditestaging.com/projects/plie-api/public/api/login',
        { method: 'POST', body: fd }
      );
      const json = await res.json();
      const token = json?.data?.token || json?.token || json?.access_token || '';
      
      if (token) {
        navigation.replace('Main', { screen: 'Events', params: { token } });
      } else {
        Alert.alert('Error', json.message || 'Login failed. Please try again.');
      }
    } catch (e) {
      console.warn('login err', e);
      Alert.alert('Error', 'An error occurred during login');
    }
    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} bounces={false}>
      <View style={styles.topSection}>
        <Text style={styles.brand}>Plie</Text>
        <View style={styles.logoPlaceholder}>
          
        </View>
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="email@email.com"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            textColor="black"
            outlineStyle={styles.outline}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={secureText}
            mode="outlined"
            style={styles.input}
            textColor="black"
            outlineStyle={styles.outline}
            autoCapitalize="none"
            right={
              <TextInput.Icon
                icon={({ size, color }) => (
                  <FontAwesomeIcon
                    icon={secureText ? faEyeSlash : faEye}
                    size={size}
                    color={color}
                  />
                )}
                onPress={() => setSecureText(!secureText)}
              />
            }
          />

          <TouchableOpacity style={styles.forgotBtn}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <Button 
            mode="contained" 
            onPress={doLogin} 
            loading={loading} 
            style={styles.signInBtn}
            labelStyle={styles.signInBtnLabel}
          >
            Sign In
          </Button>

          <View style={styles.signUpRow}>
            <Text style={styles.notAMember}>Not a member? </Text>
            <TouchableOpacity>
              <Text style={styles.signUpLink}>Sign Up Here</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or Sign In with:</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesomeIcon icon={faGoogle} size={24} color="#DB4437" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesomeIcon icon={faApple} size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesomeIcon icon={faFacebook} size={24} color="#4267B2" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.guestBtn}>
          <Text style={styles.guestText}>Enter as Guest</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  topSection: {
    minHeight: 250,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
    paddingBottom: 20,
  },
  brand: {
    fontSize: 48,
    fontWeight: '300',
    color: '#000',
    marginBottom: 20,
  },
  logoPlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: '#d9d9d9',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 30,
    paddingBottom: 50, // Increased for better scrolling
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#fff',
    marginBottom: 16,
    height: 48,
    borderRadius: 8,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    // Android elevation
    elevation: 3,
  },
  outline: {
    borderRadius: 4,
    borderColor: '#e0e0e0',
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: '-5%',
    marginBottom: 20,
  },
  forgotText: {
    fontSize: 12,
    color: '#999',
  },
  signInBtn: {
    backgroundColor: '#26d394',
    borderRadius: 8,
     alignSelf: 'flex-end',
    // height: 48,
    paddingVertical: '0.5%',
    justifyContent: 'center',
  },
  signInBtnLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  signUpRow: {
    flexDirection: 'row',
     alignSelf: 'flex-end',
    justifyContent: 'center',
    marginTop: '2%',
  },
  notAMember: {
    fontSize: 12,
    color: '#333',
  },
  signUpLink: {
    fontSize: 12,
    color: '#333',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 40,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  dividerText: {
    paddingHorizontal: 10,
    color: '#666',
    fontSize: 12,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
  },
  socialBtn: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  guestBtn: {
    alignSelf: 'flex-end',
    marginTop: 'auto',
  },
  guestText: {
    fontSize: 12,
    color: '#999',
  },
});

export default LoginScreen;
