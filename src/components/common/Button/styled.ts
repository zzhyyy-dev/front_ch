import styled, { css } from 'styled-components/native';
import { Theme } from '../../../constants/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger';
export type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  variant: ButtonVariant;
  size: ButtonSize;
  disabled: boolean;
  fullWidth?: boolean;
}

interface TextProps {
  variant: ButtonVariant;
  size: ButtonSize;
}

const getButtonVariantStyles = (variant: ButtonVariant, theme: Theme) => {
  const variants = {
    primary: css`
      background-color: ${theme.colors.primary};
      border-color: ${theme.colors.primary};
    `,
    secondary: css`
      background-color: transparent;
      border-color: ${theme.colors.primary};
    `,
    success: css`
      background-color: ${theme.colors.success};
      border-color: ${theme.colors.success};
    `,
    danger: css`
      background-color: ${theme.colors.error};
      border-color: ${theme.colors.error};
    `
  };

  return variants[variant];
};

const getButtonSizeStyles = (size: ButtonSize, theme: Theme) => {
  const sizes = {
    small: css`
      padding: ${theme.spacing.sm}px ${theme.spacing.md}px;
    `,
    medium: css`
      padding: ${theme.spacing.md}px ${theme.spacing.lg}px;
    `,
    large: css`
      padding: ${theme.spacing.lg}px ${theme.spacing.xl}px;
    `
  };

  return sizes[size];
};

const getTextVariantStyles = (variant: ButtonVariant, theme: Theme) => {
  const variants = {
    primary: css`
      color: ${theme.colors.surface};
    `,
    secondary: css`
      color: ${theme.colors.primary};
    `,
    success: css`
      color: ${theme.colors.surface};
    `,
    danger: css`
      color: ${theme.colors.surface};
    `
  };

  return variants[variant];
};

const getTextSizeStyles = (size: ButtonSize, theme: Theme) => {
  const sizes = {
    small: css`
      font-size: ${theme.fonts.sizes.sm}px;
    `,
    medium: css`
      font-size: ${theme.fonts.sizes.md}px;
    `,
    large: css`
      font-size: ${theme.fonts.sizes.lg}px;
    `
  };

  return sizes[size];
};

export const StyledButton = styled.TouchableOpacity<ButtonProps>`
  border-radius: ${({ theme }) => theme.borderRadius.md}px;
  align-items: center;
  justify-content: center;
  border-width: 1px;
  
  ${({ variant, theme }) => getButtonVariantStyles(variant, theme)}
  ${({ size, theme }) => getButtonSizeStyles(size, theme)}
  
  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}
  
  ${({ disabled, theme }) =>
    disabled &&
    css`
      background-color: ${theme.colors.text.light};
      border-color: ${theme.colors.text.light};
      opacity: 0.6;
    `}
`;

export const ButtonText = styled.Text<TextProps>`
  font-family: ${({ theme }) => theme.fonts.medium};
  text-align: center;
  
  ${({ variant, theme }) => getTextVariantStyles(variant, theme)}
  ${({ size, theme }) => getTextSizeStyles(size, theme)}
`;