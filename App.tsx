import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// ---------- Types ----------
type User = {
  fullName: string;
  email: string;
  password: string;
  dob: string;
  phone: string;
};

// ---------- Reusable components ----------
type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numbers-and-punctuation';
};

const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputFieldProps) => {
  const [hidden, setHidden] = useState(secureTextEntry);
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9AA0A6"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Text style={styles.toggle}>{hidden ? 'Show' : 'Hide'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

type AppButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
};

const AppButton = ({title, onPress, variant = 'primary'}: AppButtonProps) => (
  <TouchableOpacity
    style={[styles.button, variant === 'outline' && styles.buttonOutline]}
    onPress={onPress}>
    <Text
      style={[styles.buttonText, variant === 'outline' && styles.buttonTextOutline]}>
      {title}
    </Text>
  </TouchableOpacity>
);

// ---------- Sign Up screen ----------
type SignUpProps = {
  onRegister: (user: User) => void;
  onGoToLogin: () => void;
};

const SignUpScreen = ({onRegister, onGoToLogin}: SignUpProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView
      contentContainerStyle={styles.screen}
      keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={onGoToLogin}>
        <Text style={styles.back}>{'\u2190'}</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue!</Text>

      <InputField
        label="Full Name"
        placeholder="Lois Becket"
        value={fullName}
        onChangeText={setFullName}
      />
      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        label="Birth of date"
        placeholder="18/03/2024"
        value={dob}
        onChangeText={setDob}
        keyboardType="numbers-and-punctuation"
      />
      <InputField
        label="Phone Number"
        placeholder="(454) 726-0592"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <InputField
        label="Set Password"
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <AppButton
        title="Register"
        onPress={() => onRegister({fullName, email, password, dob, phone})}
      />

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={onGoToLogin}>
          <Text style={styles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// ---------- Login screen ----------
type LoginProps = {
  onLogin: (email: string, password: string) => void;
  onGoToSignUp: () => void;
};

const LoginScreen = ({onLogin, onGoToSignUp}: LoginProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView
      contentContainerStyle={styles.screen}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.logo}>Logoipsum</Text>

      <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
      <Text style={styles.subtitle}>Enter your email and password to log in</Text>

      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        label="Password"
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.forgotWrap}
        onPress={() => Alert.alert('Forgot password', 'Feature coming soon')}>
        <Text style={styles.link}>Forgot Password ?</Text>
      </TouchableOpacity>

      <AppButton title="Log In" onPress={() => onLogin(email, password)} />

      <Text style={styles.or}>Or</Text>

      <AppButton
        title="Continue with Google"
        variant="outline"
        onPress={() => Alert.alert('Google', 'Feature coming soon')}
      />
      <AppButton
        title="Continue with Facebook"
        variant="outline"
        onPress={() => Alert.alert('Facebook', 'Feature coming soon')}
      />

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={onGoToSignUp}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// ---------- Main App ----------
function App() {
  const [screen, setScreen] = useState<'signup' | 'login'>('signup');
  const [users, setUsers] = useState<User[]>([]);

  const handleRegister = (user: User) => {
    if (!user.fullName || !user.email || !user.password) {
      Alert.alert('Missing details', 'Please fill name, email and password');
      return;
    }
    const exists = users.some(u => u.email.toLowerCase() === user.email.toLowerCase());
    if (exists) {
      Alert.alert('Email already used', 'Please log in instead');
      return;
    }
    setUsers([...users, user]);
    Alert.alert('Success', 'Account created. Please log in.');
    setScreen('login');
  };

  const handleLogin = (email: string, password: string) => {
    const found = users.find(
      u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
    );
    Alert.alert(found ? 'User login successfully' : 'User not found');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {screen === 'signup' ? (
        <SignUpScreen
          onRegister={handleRegister}
          onGoToLogin={() => setScreen('login')}
        />
      ) : (
        <LoginScreen
          onLogin={handleLogin}
          onGoToSignUp={() => setScreen('signup')}
        />
      )}
    </KeyboardAvoidingView>
  );
}

// ---------- Styles ----------
const BLUE = '#2F6BED';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFFFFF'},
  screen: {paddingHorizontal: 24, paddingTop: 48, paddingBottom: 32},
  back: {fontSize: 24, color: '#111', marginBottom: 20},
  logo: {fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 24},
  title: {fontSize: 28, fontWeight: '700', color: '#111', marginBottom: 6},
  subtitle: {fontSize: 13, color: '#6B7280', marginBottom: 22},
  fieldWrap: {marginBottom: 14},
  label: {fontSize: 12, color: '#6B7280', marginBottom: 6},
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  input: {flex: 1, fontSize: 14, color: '#111'},
  toggle: {fontSize: 12, color: BLUE},
  button: {
    backgroundColor: BLUE,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonOutline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  buttonText: {color: '#FFFFFF', fontSize: 14, fontWeight: '600'},
  buttonTextOutline: {color: '#111'},
  forgotWrap: {alignSelf: 'flex-end', marginBottom: 6},
  link: {fontSize: 12, color: BLUE, fontWeight: '600'},
  or: {textAlign: 'center', color: '#9AA0A6', marginVertical: 14, fontSize: 12},
  footerRow: {flexDirection: 'row', justifyContent: 'center', marginTop: 24},
  footerText: {fontSize: 12, color: '#6B7280'},
});

export default App;