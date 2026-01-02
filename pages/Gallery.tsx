
import React, { useState, useRef, useEffect } from 'react';
import { GALLERY } from '../constants';
import { X, Upload, Plus, Image as ImageIcon, Info, Heart, Eye, Stethoscope, PlayCircle, Video } from 'lucide-react';
import Button from '../components/UI/Button';
import { GalleryItem } from '../types';

const STORAGE_KEY = 'fodsl_user_uploads';

const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [filter, setFilter] = useState<'All' | 'Education' | 'Testing' | 'Events' | 'Videos'>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize gallery with default and stored images
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const userUploads = stored ? JSON.parse(stored) : [];
    setItems([...userUploads, ...GALLERY]);
  }, []);

  const filteredGallery = filter === 'All' 
    ? items 
    : filter === 'Videos' 
      ? items.filter(item => item.type === 'video')
      : items.filter(item => item.category === filter && item.type === 'image');

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Please select an image smaller than 2MB.");
        return;
      }
      
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        const newItem: GalleryItem = {
          url: reader.result as string,
          type: 'image',
          category: 'Events',
          caption: `Community Photo: ${file.name} (Shared by a friend of FoDSL)`
        };
        
        const newItems = [newItem, ...items];
        setItems(newItems);
        
        // Persist to local storage (only the user uploads)
        const stored = localStorage.getItem(STORAGE_KEY);
        const userUploads = stored ? JSON.parse(stored) : [];
        localStorage.setItem(STORAGE_KEY, JSON.stringify([newItem, ...userUploads]));
        
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="animate-in fade-in duration-500">
      {/* Visual Resource Banner */}
      <section className="bg-fodsl-teal py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Signs & Outreach Gallery</h1>
            <p className="text-xl opacity-90 mb-10 leading-relaxed">
              Explore our collection of visual guides and outreach videos to learn how to keep your family and community safe from diabetes.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button variant="accent" size="lg" onClick={triggerFileInput} disabled={isUploading} className="shadow-xl">
                <Upload className="mr-2 w-6 h-6" />
                {isUploading ? 'Adding Photo...' : 'Share Your Outreach Photo'}
              </Button>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileUpload}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { id: 'All', label: 'All Media' },
              { id: 'Videos', label: 'Watch Videos', icon: <Video className="w-4 h-4 mr-2" /> },
              { id: 'Education', label: 'Signs & Food Guide' },
              { id: 'Testing', label: 'Testing Clinics' },
              { id: 'Events', label: 'Community Events' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`flex items-center px-6 py-3 rounded-xl font-bold transition-all text-sm ${
                  filter === cat.id 
                  ? 'bg-fodsl-teal text-white shadow-lg scale-105' 
                  : 'bg-fodsl-neutral text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.icon && cat.icon}
                {cat.label}
              </button>
            ))}
          </div>

          {/* Simple Icon-based guide legend */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
            <div className="flex items-center space-x-3 p-4 bg-fodsl-neutral rounded-2xl border border-slate-100">
               <div className="w-10 h-10 rounded-full bg-fodsl-accent flex items-center justify-center text-white shrink-0"><Eye size={20} /></div>
               <span className="text-xs font-bold leading-tight">Watch for signs</span>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-fodsl-neutral rounded-2xl border border-slate-100">
               <div className="w-10 h-10 rounded-full bg-fodsl-teal flex items-center justify-center text-white shrink-0"><Heart size={20} /></div>
               <span className="text-xs font-bold leading-tight">Keep health high</span>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-fodsl-neutral rounded-2xl border border-slate-100">
               <div className="w-10 h-10 rounded-full bg-fodsl-accent flex items-center justify-center text-white shrink-0"><ImageIcon size={20} /></div>
               <span className="text-xs font-bold leading-tight">Visual Help</span>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-fodsl-neutral rounded-2xl border border-slate-100">
               <div className="w-10 h-10 rounded-full bg-fodsl-teal flex items-center justify-center text-white shrink-0"><Video size={20} /></div>
               <span className="text-xs font-bold leading-tight">Watch & Learn</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGallery.map((item, idx) => (
              <div 
                key={idx} 
                className="group relative cursor-pointer overflow-hidden rounded-[2rem] bg-fodsl-neutral shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
                onClick={() => setSelectedItem(item)}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={item.type === 'video' ? item.thumbnailUrl : item.url} 
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 rounded-full bg-white/90 text-fodsl-teal flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <PlayCircle size={40} />
                      </div>
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-md z-20 ${
                    item.category === 'Education' ? 'bg-fodsl-accent' : 'bg-fodsl-teal'
                  }`}>
                    {item.type === 'video' ? 'Video' : item.category === 'Education' ? 'Guide' : item.category}
                  </div>
                </div>
                
                {/* Visual-First Caption Box */}
                <div className="p-6 bg-white min-h-[100px] flex flex-col justify-center">
                  <p className="text-slate-800 font-bold text-base leading-snug">
                    {item.caption}
                  </p>
                </div>

                {/* Hover Visual Prompt */}
                <div className="absolute inset-0 bg-fodsl-teal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-white text-fodsl-teal flex items-center justify-center shadow-2xl transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Plus size={32} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredGallery.length === 0 && (
            <div className="text-center py-32 bg-fodsl-neutral rounded-[3rem] border-2 border-dashed border-slate-200">
              <ImageIcon className="w-20 h-20 text-slate-300 mx-auto mb-6" />
              <p className="text-slate-500 text-lg font-medium">No media found here yet. Be the first to share one!</p>
              <Button variant="outline" onClick={triggerFileInput} className="mt-6">Upload Now</Button>
            </div>
          )}
        </div>
      </section>

      {/* Full-Screen Accessible Lightbox */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] bg-slate-900/98 flex items-center justify-center p-4 md:p-12 animate-in fade-in zoom-in duration-300">
          <button 
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-fodsl-accent rounded-full text-white transition-all z-[110]"
            onClick={() => setSelectedItem(null)}
            aria-label="Close Preview"
          >
            <X size={32} />
          </button>
          
          <div className="relative max-w-6xl w-full h-full flex flex-col items-center justify-center">
            {selectedItem.type === 'video' ? (
              <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white/5">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={`${selectedItem.url}?autoplay=1`} 
                  title={selectedItem.caption} 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <img 
                src={selectedItem.url} 
                alt="Visual Health Guide" 
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl ring-4 ring-white/5" 
              />
            )}
            
            <div className="mt-8 bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center text-white max-w-3xl border border-white/10">
               <p className="text-2xl font-serif font-bold leading-relaxed mb-4">
                 {selectedItem.caption}
               </p>
               <div className="flex justify-center space-x-4">
                  <span className="flex items-center text-sm font-bold text-fodsl-accent">
                    <Heart className="mr-2 fill-current" size={16} /> Friends of FoDSL
                  </span>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
