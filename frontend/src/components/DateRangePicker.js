import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function DateRangePicker({ startDate, endDate, setStartDate, setEndDate }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <DatePicker
        selected={startDate}
        onChange={(d) => setStartDate(d)}
        selectsStart
        startDate={startDate}
        endDate={endDate}
      />
      <span>to</span>
      <DatePicker
        selected={endDate}
        onChange={(d) => setEndDate(d)}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        minDate={startDate}
      />
    </div>
  );
}
