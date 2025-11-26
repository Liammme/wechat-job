
import React, { useState, useRef } from 'react';
import { Job, GlobalConfig } from './types';
import BannerPreview from './components/BannerPreview';
import JobCardPreview from './components/JobCardPreview';
import { Plus, Trash2, Download, RefreshCw, LayoutTemplate, Square } from 'lucide-react';

const DEFAULT_CONFIG: GlobalConfig = {
  companyName: 'Talentverse',
  slogan: 'Better Talent\nBetter Metaverse',
  headline: '今日招聘速览·合集',
  email: 'fiona@talent-verse.xyz',
  websiteText: '访问notion.so/Talentverse了解更多',
  themeColor: '#000000',
};

const DEFAULT_JOBS: Job[] = [
  { id: '1', title: 'Backend Engineer', salary: '面议', location: '上海' },
  { id: '2', title: '数据负责人', salary: '50-80K', location: '上海' },
  { id: '3', title: 'Senior Product Manager', salary: '40-70K', location: '上海' },
];

function App() {
  const [activeTab, setActiveTab] = useState<'banner' | 'card'>('banner');
  const [config, setConfig] = useState<GlobalConfig>(DEFAULT_CONFIG);
  const [jobs, setJobs] = useState<Job[]>(DEFAULT_JOBS);
  
  // Ref for the main banner
  const bannerRef = useRef<HTMLDivElement>(null);
  
  // Refs for individual cards are handled dynamically or by creating specific wrappers
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const addJob = () => {
    const newJob: Job = {
      id: Date.now().toString(),
      title: '岗位名称',
      salary: '面议',
      location: 'Remote',
    };
    setJobs([...jobs, newJob]);
  };

  const removeJob = (id: string) => {
    const newJobs = jobs.filter(j => j.id !== id);
    setJobs(newJobs);
  };

  const updateJob = (id: string, field: keyof Job, value: string) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, [field]: value } : j));
  };

  const handleDownload = async (element: HTMLElement | null, filename: string) => {
    if (!element) return;
    
    // @ts-ignore - html2canvas is loaded via CDN
    if (typeof window.html2canvas === 'undefined') {
        alert('Image generation library not loaded yet. Please wait a moment.');
        return;
    }

    try {
      // Create a clone of the element to avoid interfering with the live view
      // and to ensure we capture at 100% scale without CSS transforms from the preview area
      const clone = element.cloneNode(true) as HTMLElement;
      
      // Reset any transforms on the clone that might be inherited
      clone.style.transform = 'none';
      clone.style.margin = '0';
      
      // Position off-screen
      const container = document.createElement('div');
      container.style.position = 'absolute';
      container.style.top = '-9999px';
      container.style.left = '-9999px';
      container.style.zIndex = '-1';
      container.appendChild(clone);
      document.body.appendChild(container);

      // Wait for images to load in the clone
      const images = Array.from(clone.querySelectorAll('img'));
      await Promise.all(images.map(img => {
          if (img.complete) return Promise.resolve();
          return new Promise((resolve) => {
              img.onload = resolve;
              img.onerror = resolve; // Continue even if error
          });
      }));

      // Small delay to ensure rendering is stable after image load
      await new Promise(resolve => setTimeout(resolve, 200));

      // @ts-ignore
      const canvas = await window.html2canvas(clone, {
        scale: 2, // Retina quality
        backgroundColor: null,
        useCORS: true,
        allowTaint: true,
        logging: false,
      });
      
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `${filename}.png`;
      link.click();

      // Cleanup
      document.body.removeChild(container);

    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to generate image.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row font-sans text-gray-900">
      
      {/* LEFT SIDEBAR: Controls */}
      <div className="w-full lg:w-[450px] bg-white border-r border-gray-200 h-screen overflow-y-auto flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-gray-100 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <img 
              src="https://cdn-fusion.imgcdn.store/i/2025/b660bbe91f7f6ed6.png" 
              alt="Logo" 
              className="h-8 object-contain"
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">Generate professional recruitment images.</p>
        </div>

        <div className="p-6 space-y-8 pb-24">
          
          {/* Job List Section */}
          <section className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Positions (职位列表)</h3>
              <button 
                onClick={addJob}
                className="flex items-center gap-1 text-xs font-bold bg-black text-white px-3 py-1.5 rounded-full hover:bg-gray-800 transition-colors"
              >
                <Plus size={14} /> 新增一栏
              </button>
            </div>

            <div className="space-y-3">
              {jobs.map((job, index) => (
                <div key={job.id} className="group relative bg-white border border-gray-200 rounded-xl p-4 transition-all hover:shadow-md">
                  
                  <div className="flex items-center gap-2 mb-2">
                     <span className="w-5 h-5 rounded-full bg-gray-100 text-gray-500 text-[10px] flex items-center justify-center font-bold">
                        {index + 1}
                     </span>
                     <input 
                      type="text" 
                      placeholder="岗位 (Job Title)"
                      value={job.title}
                      onChange={(e) => updateJob(job.id, 'title', e.target.value)}
                      className="flex-1 font-semibold text-gray-900 bg-transparent border-b border-transparent hover:border-gray-200 focus:border-black focus:outline-none py-1 transition-colors"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 pl-7">
                     <div>
                        <label className="text-[10px] text-gray-400 font-semibold uppercase">薪资 (Salary)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 20-40k"
                          value={job.salary}
                          onChange={(e) => updateJob(job.id, 'salary', e.target.value)}
                          className="w-full text-sm text-gray-600 bg-gray-50 rounded px-2 py-1.5 focus:ring-1 focus:ring-black outline-none border border-transparent focus:bg-white transition-all"
                        />
                     </div>
                     <div>
                        <label className="text-[10px] text-gray-400 font-semibold uppercase">地址 (Location)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Shanghai"
                          value={job.location}
                          onChange={(e) => updateJob(job.id, 'location', e.target.value)}
                          className="w-full text-sm text-gray-600 bg-gray-50 rounded px-2 py-1.5 focus:ring-1 focus:ring-black outline-none border border-transparent focus:bg-white transition-all"
                        />
                     </div>
                  </div>

                  <button 
                    onClick={() => removeJob(job.id)}
                    className="absolute top-2 right-2 p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                    title="Remove Job"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              
              {jobs.length === 0 && (
                <div className="text-center py-8 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200 flex flex-col items-center gap-2">
                  <span>No jobs added yet</span>
                  <button onClick={addJob} className="text-blue-600 font-semibold text-sm hover:underline">Add your first job</button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* RIGHT MAIN: Preview Area */}
      <div className="flex-1 h-screen bg-gray-100/50 flex flex-col relative overflow-hidden">
        
        {/* Toolbar */}
        <div className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm z-30 shrink-0">
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('banner')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'banner' ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <LayoutTemplate size={16} /> 
              <span className="hidden sm:inline">Summary Banner</span>
              <span className="sm:hidden">Banner</span>
            </button>
            <button 
              onClick={() => setActiveTab('card')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'card' ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Square size={16} /> 
              <span className="hidden sm:inline">Individual Cards</span>
              <span className="sm:hidden">Cards</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
             <button 
                onClick={() => {
                   // Force re-render trick or just log
                   setConfig({...config});
                }}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100"
                title="Refresh Preview"
             >
               <RefreshCw size={18} />
             </button>
             
             {/* Only show main download if in banner mode. In card mode, we download individually. */}
             {activeTab === 'banner' && (
                 <button 
                  onClick={() => handleDownload(bannerRef.current, `${config.companyName}-summary`)}
                  className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/20"
                 >
                   <Download size={16} /> Export Banner
                 </button>
             )}
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto bg-[#e5e7eb] relative">
            <div className="min-h-full w-full flex justify-center py-12">
                {activeTab === 'banner' ? (
                   <div className="transform scale-[0.5] md:scale-[0.6] lg:scale-[0.7] xl:scale-[0.75] origin-top transition-all duration-300 mb-20">
                      <BannerPreview ref={bannerRef} config={config} jobs={jobs} />
                   </div>
                ) : (
                  <div className="flex flex-col items-center gap-12 w-full max-w-5xl px-4 pb-20">
                     {jobs.length > 0 ? (
                        jobs.map((job, index) => (
                           <div key={job.id} className="flex flex-col items-center gap-2">
                              {/* Controls for this specific card */}
                              <div className="w-full flex justify-between items-center px-4 max-w-[700px]">
                                 <span className="text-xs font-bold text-gray-400 uppercase">Card {index + 1}: {job.title}</span>
                                 <button 
                                   onClick={() => handleDownload(cardRefs.current[job.id], `${config.companyName}-${job.title}`)}
                                   className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                                 >
                                   <Download size={14} /> Download Image
                                 </button>
                              </div>
                              
                              {/* The Card Preview */}
                              <div className="transform scale-[0.6] md:scale-[0.7] lg:scale-[0.8] xl:scale-[0.9] origin-top transition-all duration-300 shadow-xl rounded-[30px] overflow-hidden">
                                 <JobCardPreview 
                                   ref={(el) => { cardRefs.current[job.id] = el }} 
                                   config={config} 
                                   job={job} 
                                 />
                              </div>
                           </div>
                        ))
                     ) : (
                       <div className="text-gray-400 mt-20">Add a job to see the preview</div>
                     )}
                  </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
}

export default App;
