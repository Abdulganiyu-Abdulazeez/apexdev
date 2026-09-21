'use client';

import React from 'react';
import Project3DCanvas from './Project3DCanvas';

interface Project3DWrapperProps {
  accentColor?: string;
  subsystemLabel?: string;
  className?: string;
}

export default function Project3DWrapper(props: Project3DWrapperProps) {
  return <Project3DCanvas {...props} />;
}
