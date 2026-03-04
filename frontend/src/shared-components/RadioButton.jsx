import './RadioButton.css';

function RadioButton({ 
  label, 
  name, 
  value, 
  checked, 
  onChange,
  disabled = false
}) {
  return (
    <div className="radio-wrapper">
      <input
        type="radio"
        id={`radio-${name}-${value}`}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="radio-input"
      />
      <label htmlFor={`radio-${name}-${value}`} className="radio-label">
        {label}
      </label>
    </div>
  );
}

export default RadioButton;
