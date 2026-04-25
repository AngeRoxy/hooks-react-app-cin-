import { useState } from "react";
import "./AddMovieModal.css";

// Composant étoiles cliquables pour le formulaire
function RatingPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="rating-picker">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          className={`rating-picker__star ${i <= (hovered || value) ? "rating-picker__star--active" : ""}`}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(i)}
          title={`${i} étoile${i > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
      {value > 0 && (
        <span className="rating-picker__label">{value}/5</span>
      )}
    </div>
  );
}

const emptyForm = { titre: "", description: "", posterURL: "", note: 0 };

function AddMovieModal({ onClose, onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // on efface l'erreur dès que l'utilisateur corrige le champ
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  }

  function validate() {
    const errs = {};
    if (!form.titre.trim()) errs.titre = "Le titre est requis.";
    if (!form.description.trim()) errs.description = "La description est requise.";
    if (form.note === 0) errs.note = "Veuillez attribuer une note.";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onAdd({ ...form, id: Date.now() });
    onClose();
  }

  // fermeture en cliquant sur le fond
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal__header">
          <h2 id="modal-title" className="modal__title">Ajouter un film</h2>
          <button className="modal__close" onClick={onClose} aria-label="Fermer">✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="titre">Titre *</label>
            <input
              id="titre"
              className={`form-input ${errors.titre ? "form-input--error" : ""}`}
              value={form.titre}
              onChange={(e) => handleChange("titre", e.target.value)}
              placeholder="Ex: Le Parrain"
            />
            {errors.titre && <span className="form-error">{errors.titre}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description *</label>
            <textarea
              id="description"
              className={`form-input form-input--textarea ${errors.description ? "form-input--error" : ""}`}
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Résumé du film…"
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="posterURL">URL du poster (optionnel)</label>
            <input
              id="posterURL"
              className="form-input"
              value={form.posterURL}
              onChange={(e) => handleChange("posterURL", e.target.value)}
              placeholder="https://…"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Note *</label>
            <RatingPicker value={form.note} onChange={(val) => handleChange("note", val)} />
            {errors.note && <span className="form-error">{errors.note}</span>}
          </div>

          <div className="modal__actions">
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="btn btn--primary">
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMovieModal;