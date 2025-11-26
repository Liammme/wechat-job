
import React, { forwardRef } from 'react';
import { Job, GlobalConfig } from '../types';

interface JobCardPreviewProps {
  config: GlobalConfig;
  job: Job;
}

const JobCardPreview = forwardRef<HTMLDivElement, JobCardPreviewProps>(({ config, job }, ref) => {
  return (
    <div 
      ref={ref}
      className="bg-white flex flex-col justify-between relative overflow-hidden box-border shadow-xl"
      style={{ 
        width: '952px', 
        height: '253px', 
        borderRadius: '30px',
        padding: '40px 50px', 
        fontFamily: '"PingFang SC", sans-serif',
        fontWeight: 500
      }} 
    >
      {/* Top Row: Title & Salary */}
      <div className="flex justify-between items-start w-full">
        <h2 
          className="text-[#1a1a1a] truncate max-w-[60%] leading-normal pb-2"
          style={{ fontSize: '36px', fontWeight: 'bold', letterSpacing: 'normal' }}
        >
          {job.title}
        </h2>
        <div className="flex items-baseline whitespace-nowrap shrink-0 justify-end flex-1 pl-4">
           <span className="text-[#1a1a1a] mr-2" style={{ fontSize: '36px', letterSpacing: 'normal' }}>薪资:</span>
           <span className="text-[#1a1a1a]" style={{ fontSize: '36px', letterSpacing: 'normal' }}>{job.salary}</span>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-grow"></div>

      {/* Bottom Row: Location & Contact */}
      <div className="flex justify-between items-end w-full">
        <div className="flex items-baseline shrink-0">
           <span className="text-[#1a1a1a] mr-3 shrink-0" style={{ fontSize: '30px', letterSpacing: 'normal' }}>工作地点:</span>
           <span className="text-[#1a1a1a]" style={{ fontSize: '30px', letterSpacing: 'normal' }}>{job.location}</span>
        </div>

        <div className="flex items-baseline justify-end flex-1 pl-4 min-w-0">
          <span className="mr-2 shrink-0" style={{ fontSize: '30px', color: '#0303DD', letterSpacing: 'normal' }}>投递邮箱:</span>
          <span className="underline decoration-2 underline-offset-4" style={{ fontSize: '30px', color: '#0303DD', letterSpacing: 'normal' }}>
             {config.email}
          </span>
        </div>
      </div>
    </div>
  );
});

JobCardPreview.displayName = 'JobCardPreview';

export default JobCardPreview;
