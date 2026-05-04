export default function TextAreaCard({
    title,
    description,
    value,
    onChange,
    placeholder,
    onSubmit,
    onSample,
    loading,
    buttonText,
  }) {
    return (
      <div className="input-card">
        <div className="card-top">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
  
          <button className="ghost-btn" onClick={onSample} type="button">
            Load Sample
          </button>
        </div>
  
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
  
        <button className="primary-btn" onClick={onSubmit} disabled={loading}>
          {loading ? "Processing..." : buttonText}
        </button>
      </div>
    );
  }