import React, { useState, ChangeEvent } from 'react';

type PatternType = 'daily' | 'weekly' | 'monthly';

interface DaysSelection {
  monday: boolean;
  tuesday: boolean;
  wednesday: boolean;
  thursday: boolean;
  friday: boolean;
  saturday: boolean;
  sunday: boolean;
}

const RecurrencePatternGenerator: React.FC = () => {
  const [pattern, setPattern] = useState<PatternType>('daily');
  const [time, setTime] = useState<string>('10:30');
  const [date, setDate] = useState<number>(1);

  const [days, setDays] = useState<DaysSelection>({
    monday: false,
    tuesday: false,
    wednesday: false,
    thursday: false,
    friday: false,
    saturday: false,
    sunday: false,
  });

  const handlePatternChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setPattern(e.target.value as PatternType);
  };

  const handleTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTime(e.target.value);
  };

  const handleDayChange = (day: keyof DaysSelection) => {
    setDays((prev) => ({
      ...prev,
      [day]: !prev[day],
    }));
  };

  const handleDateChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setDate(Number(e.target.value));
  };

  const getOrdinalSuffix = (day: number): string => {
    if (day >= 11 && day <= 13) return `${day}th`;
    switch (day % 10) {
      case 1:
        return `${day}st`;
      case 2:
        return `${day}nd`;
      case 3:
        return `${day}rd`;
      default:
        return `${day}th`;
    }
  };

  const generateDescription = (): string => {
    if (pattern === 'daily') {
      return `Runs every day at ${time}.`;
    }

    if (pattern === 'weekly') {
      const selectedDays = Object.entries(days)
        .filter(([_, selected]) => selected)
        .map(([day]) => day.charAt(0).toUpperCase() + day.slice(1));

      if (selectedDays.length === 0) {
        return `Runs every week at ${time}.`;
      }

      return `Runs every week on ${selectedDays.join(', ')} at ${time}.`;
    }

    if (pattern === 'monthly') {
      return `Runs every month on the ${getOrdinalSuffix(
        date
      )} day at ${time}.`;
    }

    return '';
  };

  return (
    <div className="recurrence-form">
      <div className="form-group">
        <label htmlFor="pattern">Recurrence Pattern</label>
        <select id="pattern" value={pattern} onChange={handlePatternChange}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="time">Time</label>
        <input
          type="time"
          id="time"
          className="time-input"
          value={time}
          onChange={handleTimeChange}
        />
      </div>

      {pattern === 'weekly' && (
        <div className="form-group">
          <label>Days of Week</label>
          <div className="days-selection">
            {Object.keys(days).map((day) => (
              <label key={day} className="day-checkbox">
                <input
                  type="checkbox"
                  checked={days[day as keyof DaysSelection]}
                  onChange={() =>
                    handleDayChange(day as keyof DaysSelection)
                  }
                />
                {day.charAt(0).toUpperCase() + day.slice(1)}
              </label>
            ))}
          </div>
        </div>
      )}

      {pattern === 'monthly' && (
        <div className="form-group">
          <label htmlFor="date">Day of Month</label>
          <select
            id="date"
            className="date-input"
            value={date}
            onChange={handleDateChange}
          >
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="description">
        <h3>Generated Description:</h3>
        <p>{generateDescription()}</p>
      </div>
    </div>
  );
};

export default RecurrencePatternGenerator;
