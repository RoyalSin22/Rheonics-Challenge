
export default function TextAreaField({
  name,
  label,
  description,
  value = '',
  onChange,
  placeholder,
  required = false,
  maxLength = 2000,
  rows = 5,
  error,
}) {
  const describedBy = [
    description && `${name}-description`,
    `${name}-counter`,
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

      <textarea
        id={name}
        name={name}
        className={`form-input form-textarea ${
          error ? 'invalid' : ''
        }`}
        value={value}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        onChange={(event) =>
          onChange(name, event.target.value)
        }
      />

      <p
        id={`${name}-counter`}
        className="character-count"
      >
        {value.length} / {maxLength} characters
      </p>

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
