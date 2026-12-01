import React from 'react';
import { SystrayOutput } from 'zebar';

const SystrayComponent = React.memo(function Host({ systray }: { systray: SystrayOutput | null }) {
  const [open, setOpen] = React.useState<boolean>(false);

  if (systray === null) return '';
  return (
    <div className="widget systray">
      {systray.icons.map((icon) => (
        <img key={icon.id} src={icon.iconUrl}></img>
      ))}
      <span style={{ whiteSpace: 'pre' }}></span>
    </div>
  );
});

export default SystrayComponent;
