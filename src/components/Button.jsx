const Button = ({ variant = 'primary', children, onClick, disabled }) => {
  const cls = variant === 'primary' ? 'btn-primary'
    : variant === 'secondary' ? 'btn-secondary'
    : 'btn-disabled';

  return (
    <button className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
