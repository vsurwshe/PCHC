import './SelectField.css';

function SelectField({ 
  label, 
  name,
  value, 
  onChange, 
  options = [],
  error,
  required = false,
  disabled = false,
  placeholder = 'Select an option'
}) {
  return (
    <div className="select-field-wrapper">
      {label && (
        <label className="select-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <select
        name={name}
        className={`select-field ${error ? 'select-error' : ''}`}
        value={value}
        onChange={onChange}
        disabled={disabled}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}

export default SelectField;
