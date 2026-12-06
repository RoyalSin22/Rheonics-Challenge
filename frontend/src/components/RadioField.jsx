
export default function RadioField({
  name,
  label,
  options,
  value,
  onChange,
  description,
  required = false,
  error,
}) {
  return (
    <fieldset
      className="field-group"
      aria-describedby={error ? `${name}-error` : undefined}
    >
      <legend className="field-label">
        {label}
        {required && (
          <span className="required-mark"> *</span>
        )}
      </legend>

      {description && (
        <p className="field-description">
          {description}
        </p>
      )}

      <div className="radio-options">
        {options.map((option) => (
          <label
            key={option.value}
            className={`radio-option ${
              value === option.value ? 'selected' : ''
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(event) =>
                onChange(name, event.target.value)
              }
              required={required}
              aria-invalid={Boolean(error)}
            />

            <span className="radio-option-content">
              <span className="option-label">
                {option.label}
              </span>

              {option.description && (
                <span className="option-description">
                  {option.description}
                </span>
              )}
            </span>
          </label>
        ))}
      </div>

      {error && (
        <p
          id={`${name}-error`}
          className="field-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </fieldset>
  )
}
