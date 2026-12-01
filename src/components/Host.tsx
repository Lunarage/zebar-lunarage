import React from 'react';
import { HostOutput } from 'zebar';

const HostComponent = React.memo(function Host({ host }: { host: HostOutput | null }) {
  if (host === null) return '';
  return (
    <div className="widget host">
      <div className="nerd-icon" style={{ fontSize: '1.1em' }}>
        &nbsp;
      </div>
      <span style={{ whiteSpace: 'pre' }}>
        {Math.floor(host.uptime / 86400000) > 0 &&
          `${Math.floor(host.uptime / (24 * 60 * 60 * 1000))} days`}
        {`${(Math.floor(host.uptime / (60 * 60 * 1000)) % 24).toString().padStart(2, ' ')}:${(
          Math.floor(host.uptime / (60 * 1000)) % 60
        )
          .toString()
          .padStart(2, '0')}`}
      </span>
    </div>
  );
});

export default HostComponent;
