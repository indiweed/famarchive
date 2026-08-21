import styles from './Button.module.css';

type ButtonType = 'primary' | 'secondary' | 'danger' | 'ghost' | 'disabled';
type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  type?: ButtonType;        
  size?: ButtonSize;        
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export default function Button({
  type = 'primary',
  size = 'medium',
  children,
  onClick,
  disabled = false,
  className = '',
}: ButtonProps) {
  const buttonClasses = [
    styles.btn,
    styles[type],
    styles[size],
    disabled && styles.disabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}