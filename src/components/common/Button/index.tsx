import React from 'react';
import { ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { useTheme } from 'styled-components/native';
import { StyledButton, ButtonText, ButtonVariant, ButtonSize } from './styled';

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  ...props
}) => {
  const theme = useTheme();
  const isDisabled = disabled || loading;

  const getIndicatorColor = (): string => {
    if (variant === 'secondary') {
      return theme.colors.primary;
    }
    return theme.colors.surface;
  };

  return (
    <StyledButton
      variant={variant}
      size={size}
      disabled={isDisabled}
      fullWidth={fullWidth}
      activeOpacity={0.8}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={getIndicatorColor()} />
      ) : (
        <ButtonText variant={variant} size={size}>
          {title}
        </ButtonText>
      )}
    </StyledButton>
  );
};

export default Button;