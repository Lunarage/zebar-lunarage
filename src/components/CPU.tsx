import { motion } from 'framer-motion';
import React from 'react';
import { CpuOutput } from 'zebar';

const CPUComponent = React.memo(function CPU({ cpu }: { cpu: CpuOutput | null }) {
  if (cpu === null) return '';
  const highUse = cpu.usage > 85;
  return (
    <motion.div
      className="widget cpu"
      animate={
        highUse
          ? {
              color: ['#8aadf4', '#ed8796', '#8aadf4'],
              borderColor: ['#8aadf4', '#ed8796', '#8aadf4'],
            }
          : {}
      }
      transition={{ repeat: Infinity, duration: '1' }}
    >
      <>
        <div className={`nerd-icon ${highUse ? 'high-usage' : ''}`}>&nbsp;</div>
        <span style={{ whiteSpace: 'pre' }}>
          {Math.round(cpu.usage).toString().padStart(3, ' ')}%
        </span>
      </>
    </motion.div>
  );
});

export default CPUComponent;
