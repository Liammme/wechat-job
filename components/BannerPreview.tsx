import React, { forwardRef } from 'react';
import { Job, GlobalConfig } from '../types';

interface BannerPreviewProps {
  config: GlobalConfig;
  jobs: Job[];
}

const BannerPreview = forwardRef<HTMLDivElement, BannerPreviewProps>(({ config, jobs }, ref) => {
  return (
    <div 
      ref={ref}
      className="w-[952px] bg-white rounded-[40px] overflow-hidden shadow-2xl flex flex-col relative"
      style={{ fontFamily: '"PingFang SC", sans-serif', fontWeight: 500 }}
    >
      {/* Header Image - Fixed */}
      <div className="shrink-0">
        <img 
          src="/images/header.png" 
          alt="Banner Header" 
          className="w-full h-auto block"
        />
      </div>

      {/* Body Section - Adaptive Height */}
      <div className="flex flex-col bg-white w-full">
        
        {/* Top Padding: 76px from header bottom to first text */}
        <div style={{ height: '76px' }} className="w-full shrink-0"></div>

        {/* Job List */}
        <div className="px-[52px] flex flex-col gap-6 w-full box-border">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <div key={job.id} className="flex justify-between items-baseline w-full">
                {/* Job Title */}
                <span className="text-[36px] leading-normal text-[#1a1a1a] truncate max-w-[70%] pb-2" style={{ fontWeight: 'bold', letterSpacing: 'normal' }}>
                  {job.title}
                </span>
                
                {/* Right Side: Location Only (Salary removed) */}
                <div className="flex items-baseline justify-end shrink-0 max-w-[30%]">
                  <span className="text-[32px] text-[#9CA3AF] whitespace-nowrap font-bold pb-2" style={{ letterSpacing: 'normal' }}>
                    {job.location}
                  </span>
                </div>
              </div>
            ))
          ) : (
             <div className="text-center text-gray-300 text-3xl italic py-10">
                Add positions on the left to generate list
             </div>
          )}
        </div>

        {/* Bottom Padding: 76px from last text to footer top */}
        <div style={{ height: '76px' }} className="w-full shrink-0"></div>

      </div>

      {/* Footer Image */}
      <div className="shrink-0 flex justify-center pb-8 bg-white">
        <img 
          src="/images/footer.png" 
          alt="Banner Footer"
          style={{ width: '844.38px' }}
          className="h-auto block"
        />
      </div>
    </div>
  );
});

BannerPreview.displayName = 'BannerPreview';

export default BannerPreview;
