import { useEffect, useRef, useState } from "react";
import { validateItem } from "../lib/schedule.js";

const EMPTY_FORM = {
  title: "",
  date: "",
  start: "",
  end: "",
  notes: "",
};

export default function ScheduleForm({ onSubmit, onCancel, initialValue }) {
  const isEditing = Boolean(initialValue);
  const [values, setValues] = useState(initialValue || EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const lastInitialId = useRef(initialValue ? initialValue.id : null);

  useEffect(() => {
    const nextId = initialValue ? initialValue.id : null;
    if (nextId !== lastInitialId.current) {
      lastInitialId.current = nextId;
      setValues(initialValue || EMPTY_FORM);
      setErrors({});
    }
  }, [initialValue]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const fieldErrors = validateItem(values);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    onSubmit(values, initialValue ? initialValue.id : null);
    if (!isEditing) setValues(EMPTY_FORM);
  }

  function handleCancel() {
    setValues(EMPTY_FORM);
    setErrors({});
    if (onCancel) onCancel();
  }

  return (
    <form className="sched-card sched-form" onSubmit={handleSubmit} noValidate>
      <div className="sched-field">
        <label className="sched-label" htmlFor="item-title">
          Title
        </label>
        <input
          className={errors.title ? "sched-input sched-input-error" : "sched-input"}
          id="item-title"
          name="title"
          type="text"
          maxLength={80}
          placeholder="What is it?"
          value={values.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "item-title-error" : undefined}
        />
        {errors.title ? (
          <p className="sched-error" id="item-title-error">
            {errors.title}
          </p>
        ) : null}
      </div>

      <div className="sched-field">
        <label className="sched-label" htmlFor="item-date">
          Date
        </label>
        <input
          className={errors.date ? "sched-input sched-input-error" : "sched-input"}
          id="item-date"
          name="date"
          type="date"
          value={values.date}
          onChange={handleChange}
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? "item-date-error" : undefined}
        />
        {errors.date ? (
          <p className="sched-error" id="item-date-error">
            {errors.date}
          </p>
        ) : null}
      </div>

      <div className="sched-time-row">
        <div className="sched-field">
          <label className="sched-label" htmlFor="item-start">
            Start
          </label>
          <input
            className={errors.start ? "sched-input sched-input-error" : "sched-input"}
            id="item-start"
            name="start"
            type="time"
            value={values.start}
            onChange={handleChange}
            aria-invalid={Boolean(errors.start)}
            aria-describedby={errors.start ? "item-start-error" : undefined}
          />
          {errors.start ? (
            <p className="sched-error" id="item-start-error">
              {errors.start}
            </p>
          ) : null}
        </div>

        <div className="sched-field">
          <label className="sched-label" htmlFor="item-end">
            End
          </label>
          <input
            className={errors.end ? "sched-input sched-input-error" : "sched-input"}
            id="item-end"
            name="end"
            type="time"
            value={values.end}
            onChange={handleChange}
            aria-invalid={Boolean(errors.end)}
            aria-describedby={errors.end ? "item-end-error" : undefined}
          />
          {errors.end ? (
            <p className="sched-error" id="item-end-error">
              {errors.end}
            </p>
          ) : null}
        </div>
      </div>

      <div className="sched-field">
        <label className="sched-label" htmlFor="item-notes">
          Notes <span className="sched-label-hint">(optional)</span>
        </label>
        <textarea
          className={errors.notes ? "sched-input sched-textarea sched-input-error" : "sched-input sched-textarea"}
          id="item-notes"
          name="notes"
          rows={2}
          maxLength={200}
          placeholder="Anything worth remembering"
          value={values.notes}
          onChange={handleChange}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? "item-notes-error" : undefined}
        />
        {errors.notes ? (
          <p className="sched-error" id="item-notes-error">
            {errors.notes}
          </p>
        ) : null}
      </div>

      <div className="sched-form-actions">
        <button className="sched-btn sched-btn-primary" type="submit">
          {isEditing ? "Save changes" : "Add item"}
        </button>
        {isEditing ? (
          <button className="sched-btn sched-btn-ghost" type="button" onClick={handleCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
