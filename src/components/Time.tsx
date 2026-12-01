import React from 'react';
import { DateOutput } from 'zebar';

const TimeComponent = React.memo(function Time({
  day,
  week,
  date,
  clock,
  zone,
}: {
  day: DateOutput | null;
  week: DateOutput | null;
  date: DateOutput | null;
  clock: DateOutput | null;
  zone: DateOutput | null;
}) {
  return (
    <div className="widget time">
      <span className="nerd-icon">󰸗&nbsp;</span>
      {day?.formatted ?? 'ddd'} ({week?.formatted ?? 'ww'}) {date?.formatted ?? 'YYYY-MM-DD'}{' '}
      <span className="nerd-icon">&nbsp;</span> {clock?.formatted ?? 'HH:MM:SS'}
      <span className="nerd-icon">&nbsp;</span> {zone?.formatted ?? '±ZZZZ'}
    </div>
  );
});

export default TimeComponent;
