import { motion } from 'framer-motion';
import React from 'react';
import { MemoryOutput } from 'zebar';

const MemoryComponent = React.memo(function Memory({ memory }: { memory: MemoryOutput | null }) {
  if (memory === null) return '';
  const highUse = memory.usage > 90;
  return (
    <motion.div
      className="widget memory"
      animate={
        highUse ? {
          color: ['#a6da95', '#ed8796', '#a6da95'],
          borderColor: ['#a6da95', '#ed8796', '#a6da95'],
        } : {}
      }
      transition={{ repeat: Infinity, duration: '1' }}
    >
      <div className={`nerd-icon`} style={{ fontSize: '1.2em' }}>
        󰘚&nbsp;
      </div>
      <span style={{ whiteSpace: 'pre' }}>
        {Math.round(memory.usage).toString().padStart(3, ' ')}%
      </span>
    </motion.div>
  );
});

export default MemoryComponent;
