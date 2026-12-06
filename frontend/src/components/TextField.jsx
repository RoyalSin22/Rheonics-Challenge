
export default function TextField({
  name,
  label,
  value = '',
  onChange,
  error,
  description,
  placeholder,
  type = 'text',
  required = false,
  maxLength = 200,
  min,
  max,
  step,
  autoComplete,
}) {
  const descriptionIds = [
    description && `${name}-description`,
    error && `${name}-error`,
  ].filter(Boolean).join(' ')

  return (
    <div className="text-field">
      <label className="field-label" htmlFor={name}>
        {label}

        {required && (
          <span className="required-mark"> *</span>
        )}
      </label>

      {description && (
        <p
          id={`${name}-description`}
          className="field-description"
        >
          {description}
        </p>
      )}

      <input
        id={name}
        name={name}
        type={type}
        className={`form-input ${error ? 'invalid' : ''}`}
        value={value}
        placeholder={placeholder}
        maxLength={type !== 'number' ? maxLength : undefined}
        min={min}
        max={max}
        step={step}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={descriptionIds || undefined}
        onChange={(event) =>
          onChange(name, event.target.value)
        }
      />

      {error && (
        <p
          id={`${name}-error`}
          className="field-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
}
