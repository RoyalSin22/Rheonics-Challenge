
export default function CheckboxField({
  name,
  label,
  description,
  options,
  value = [],
  onChange,
  required = false,
  error,
}) {
  function handleToggle(optionValue) {
    const nextValues = value.includes(optionValue)
      ? value.filter((item) => item !== optionValue)
      : [...value, optionValue]

    onChange(name, nextValues)
  }

  const describedBy = [
    description && `${name}-description`,
    error && `${name}-error`,
  ].filter(Boolean).join(' ')

  return (
    <fieldset
      className="field-group"
      aria-describedby={describedBy || undefined}
    >
      <legend className="field-label">
        {label}

        {required && (
          <span className="required-mark"> *</span>
        )}
      </legend>

      {description && (
        <p
          id={`${name}-description`}
          className="field-description"
        >
          {description}
        </p>
      )}

      <div className="checkbox-options">
        {options.map((option) => {
          const isSelected = value.includes(option.value)

          return (
            <label
              key={option.value}
              className={`checkbox-option ${
                isSelected ? 'selected' : ''
              }`}
            >
              <input
                type="checkbox"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={() => handleToggle(option.value)}
                aria-invalid={Boolean(error)}
              />

              <span className="option-label">
                {option.label}
              </span>
            </label>
          )
        })}
      </div>

      <p className="selection-count">
        {value.length} selected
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
    </fieldset>
  )
}
