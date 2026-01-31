import React, { useState, ChangeEvent } from 'react';

interface CronFields {
  seconds: string;
  minutes: string;
  hours: string;
  days: string;
  month: string;
  dayOfWeek: string;
}

const DEFAULT_FIELDS: CronFields = {
  seconds: '*',
  minutes: '*',
  hours: '*',
  days: '*',
  month: '*',
  dayOfWeek: '*',
};

const CronExpressionEvaluator: React.FC = () => {
  const [cronExpression, setCronExpression] = useState<string>('');
  const [fields, setFields] = useState<CronFields>(DEFAULT_FIELDS);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCronExpression(value);

    // Trim and split by one-or-more spaces
    const parts = value.trim().split(/\s+/);

    // If invalid cron (not exactly 6 fields)
    if (parts.length !== 6) {
      setFields(DEFAULT_FIELDS);
      return;
    }

    const [
      seconds,
      minutes,
      hours,
      days,
      month,
      dayOfWeek,
    ] = parts;

    setFields({
      seconds,
      minutes,
      hours,
      days,
      month,
      dayOfWeek,
    });
  };

  const renderField = (label: string, value: string) => (
    <div className="cron-field">
      <strong>{label}:</strong> {value}
      {value !== '*' && <span className="field-indicator"> (active)</span>}
    </div>
  );

  return (
    <div className="cron-evaluator">
      <div className="cron-inputs">
        <label htmlFor="cronInput">Cron Expression</label>
        <input
          type="text"
          id="cronInput"
          value={cronExpression}
          onChange={handleInputChange}
          placeholder="e.g., 0 15 12 1 JAN MON"
        />
      </div>

      <div className="cron-fields-preview">
        <h4>Parsed Fields</h4>
        {renderField('Seconds', fields.seconds)}
        {renderField('Minutes', fields.minutes)}
        {renderField('Hours', fields.hours)}
        {renderField('Days', fields.days)}
        {renderField('Month', fields.month)}
        {renderField('Day of Week', fields.dayOfWeek)}
      </div>
    </div>
  );
};

export default CronExpressionEvaluator;
