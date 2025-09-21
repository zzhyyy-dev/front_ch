import React, { useState } from 'react';
import { ActivityIndicator, Alert } from 'react-native';
import { useAuthContext } from '../../../context/AuthContext';
import { AuthStackScreenProps } from '../../../navigation/types';
import {
  Container,
  SafeArea,
  Content,
  Header,
  Title,
  Subtitle,
  Form,
  InputContainer,
  InputWrapper,
  StyledTextInput,
  EyeButton,
  EyeIcon,
  ForgotPasswordContainer,
  ForgotPasswordText,
  LoginButton,
  LoginButtonText,
  Footer,
  SignupContainer,
  SignupText,
  SignupLink,
  LoadingContainer,
  LoadingText,
  ErrorContainer,
  ErrorText,
} from './styled';

type Props = AuthStackScreenProps<'Login'>;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, isLoading, error } = useAuthContext();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [fieldStates, setFieldStates] = useState({
    emailFocused: false,
    passwordFocused: false,
    passwordVisible: false
  });

  const [formErrors, setFormErrors] = useState({
    email: '',
    password: ''
  });

  const validateForm = (): boolean => {
    const errors = {
      email: '',
      password: ''
    };

    if (!formData.email.trim()) {
      errors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email inválido';
    }

    if (!formData.password.trim()) {
      errors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 3) {
      errors.password = 'Senha deve ter pelo menos 3 caracteres';
    }

    setFormErrors(errors);
    return !errors.email && !errors.password;
  };

  const handleLogin = async (): Promise<void> => {
    if (!validateForm()) return;

    try {

      await login(formData.email, formData.password);
    } catch (error) {
      console.log('Login error handled by context');
    }
  };

  const handleForgotPassword = (): void => {
    Alert.alert(
      'Recuperar Senha',
      'Funcionalidade em desenvolvimento. Use pedro/123 para testar.',
      [{ text: 'OK' }]
    );
  };

  const handleSignup = (): void => {
    Alert.alert(
      'Cadastro',
      'Funcionalidade em desenvolvimento.',
      [{ text: 'OK' }]
    );
  };

  const togglePasswordVisibility = (): void => {
    setFieldStates(prev => ({
      ...prev,
      passwordVisible: !prev.passwordVisible
    }));
  };

  const isFormValid = formData.email.trim() && formData.password.trim();

  return (
    <Container>
      <SafeArea>
        <Content>
          <Header>
            <Title>Bem-vindo(a)!</Title>
            <Subtitle>
              Entre na sua conta para continuar{'\n'}
              acompanhando seus hábitos
            </Subtitle>
          </Header>

          {error && (
            <ErrorContainer>
              <ErrorText>{error}</ErrorText>
            </ErrorContainer>
          )}

          <Form>
            <InputContainer>
              <InputWrapper
                isFocused={fieldStates.emailFocused}
                hasError={!!formErrors.email}
              >
                <StyledTextInput
                  placeholder="seu.email@exemplo.com"
                  placeholderTextColor="#707070"
                  value={formData.email}
                  onChangeText={(text) => {
                    setFormData(prev => ({ ...prev, email: text }));
                    if (formErrors.email) {
                      setFormErrors(prev => ({ ...prev, email: '' }));
                    }
                  }}
                  onFocus={() => setFieldStates(prev => ({ ...prev, emailFocused: true }))}
                  onBlur={() => setFieldStates(prev => ({ ...prev, emailFocused: false }))}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </InputWrapper>
            </InputContainer>

            <InputContainer>
              <InputWrapper
                isFocused={fieldStates.passwordFocused}
                hasError={!!formErrors.password}
              >
                <StyledTextInput
                  placeholder="* * * * * * * *"
                  placeholderTextColor="#707070"
                  value={formData.password}
                  onChangeText={(text) => {
                    setFormData(prev => ({ ...prev, password: text }));
                    if (formErrors.password) {
                      setFormErrors(prev => ({ ...prev, password: '' }));
                    }
                  }}
                  onFocus={() => setFieldStates(prev => ({ ...prev, passwordFocused: true }))}
                  onBlur={() => setFieldStates(prev => ({ ...prev, passwordFocused: false }))}
                  secureTextEntry={!fieldStates.passwordVisible}
                />
                <EyeButton onPress={togglePasswordVisibility}>
                  <EyeIcon>{fieldStates.passwordVisible ? '🙈' : '👁️'}</EyeIcon>
                </EyeButton>
              </InputWrapper>
            </InputContainer>

            <ForgotPasswordContainer>
              <ForgotPasswordText onPress={handleForgotPassword}>
                Esqueceu a senha?
              </ForgotPasswordText>
            </ForgotPasswordContainer>

            <LoginButton
              disabled={!isFormValid || isLoading}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <LoadingContainer>
                  <ActivityIndicator color="#FFFFFF" size="small" />
                  <LoadingText>Entrando...</LoadingText>
                </LoadingContainer>
              ) : (
                <LoginButtonText>ENTRAR</LoginButtonText>
              )}
            </LoginButton>
          </Form>

          <Footer>
            <SignupContainer>
              <SignupText>Não tem uma conta?</SignupText>
              <SignupLink onPress={handleSignup}>Cadastre-se</SignupLink>
            </SignupContainer>
          </Footer>
        </Content>
      </SafeArea>
    </Container>
  );
};

export default LoginScreen;