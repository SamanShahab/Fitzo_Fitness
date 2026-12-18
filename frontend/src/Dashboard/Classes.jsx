import { useState, useEffect } from 'react';
import { Play, Clock, Users, Calendar, MapPin, Search, Grid, List, Zap, Dumbbell, Heart, Bike, Activity } from 'lucide-react';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [viewMode, setViewMode] = useState('cards');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/classes');
      const data = await response.json();
      console.log('Fetched classes:', data);
      
      if (data.success && data.data) {
        console.log('Classes with video links:', data.data.map(c => ({ name: c.name, videoLink: c.videoLink })));
        setClasses(data.data);
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWatchVideo = (cls) => {
    console.log('Selected class:', cls);
    console.log('Video link:', cls.videoLink);
    
    // Convert YouTube share link to embed format
    let videoUrl = cls.videoLink;
    if (videoUrl) {
      // Convert youtu.be to embed format
      if (videoUrl.includes('youtu.be/')) {
        const videoId = videoUrl.split('youtu.be/')[1].split('?')[0];
        videoUrl = `https://www.youtube.com/embed/${videoId}`;
      }
      // Convert watch?v= to embed format
      else if (videoUrl.includes('watch?v=')) {
        const videoId = videoUrl.split('watch?v=')[1].split('&')[0];
        videoUrl = `https://www.youtube.com/embed/${videoId}`;
      }
    }
    
    console.log('Converted video URL:', videoUrl);
    setSelectedClass({ ...cls, videoLink: videoUrl });
    setShowVideoModal(true);
  };

  const getClassIcon = (type) => {
    const IconComponent = {
      hiit: Zap,
      strength: Dumbbell,
      yoga: Activity,
      cardio: Heart,
      cycling: Bike,
      pilates: Activity
    }[type] || Dumbbell;
    
    return <IconComponent size={32} />;
  };

  const getClassColor = (type) => {
    const colors = {
      hiit: '#ef4444',
      strength: '#3b82f6',
      yoga: '#8b5cf6',
      cardio: '#ec4899',
      cycling: '#eab308',
      pilates: '#10b981'
    };
    return colors[type] || '#6b7280';
  };

  const filteredClasses = classes.filter(cls => {
    const matchesSearch = cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cls.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || cls.type === filterType;
    return matchesSearch && matchesType;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-white text-xl">Loading classes...</div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Fitness Classes</h1>
          <p className="text-gray-400 mt-1">Browse and watch available fitness classes</p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="glass-effect rounded-xl p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by class name or instructor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-500"
          >
            <option value="all">All Types</option>
            <option value="hiit">HIIT</option>
            <option value="strength">Strength</option>
            <option value="yoga">Yoga</option>
            <option value="cardio">Cardio</option>
            <option value="cycling">Cycling</option>
            <option value="pilates">Pilates</option>
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'cards' ? 'bg-red-500 text-white' : 'bg-gray-800/50 text-gray-400'}`}
            >
              <Grid size={20} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-red-500 text-white' : 'bg-gray-800/50 text-gray-400'}`}
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>

      {classes.length === 0 ? (
        <div className="glass-effect rounded-xl p-12 text-center">
          <p className="text-gray-400 text-lg">No classes available at the moment</p>
        </div>
      ) : filteredClasses.length === 0 ? (
        <div className="glass-effect rounded-xl p-12 text-center">
          <p className="text-gray-400 text-lg">No classes found matching your search</p>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredClasses.map((cls) => (
            <div
              key={cls._id}
              className="glass-effect rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
              style={{ borderColor: getClassColor(cls.type) }}
            >
              <div
                className="h-24 flex items-center justify-center text-4xl"
                style={{ background: `linear-gradient(135deg, ${getClassColor(cls.type)}20, ${getClassColor(cls.type)}10)` }}
              >
                {getClassIcon(cls.type)}
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-white">{cls.name}</h3>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ background: `${getClassColor(cls.type)}20`, color: getClassColor(cls.type) }}
                  >
                    {cls.type.toUpperCase()}
                  </span>
                </div>

                <p className="text-gray-400 text-xs mb-3 line-clamp-2">
                  {cls.description || 'Join this amazing fitness class and achieve your goals!'}
                </p>

                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center text-gray-300 text-xs">
                    <Calendar size={14} className="mr-2" style={{ color: getClassColor(cls.type) }} />
                    {new Date(cls.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-gray-300 text-xs">
                    <Clock size={14} className="mr-2" style={{ color: getClassColor(cls.type) }} />
                    {cls.startTime} - {cls.endTime}
                  </div>
                  <div className="flex items-center text-gray-300 text-xs">
                    <MapPin size={14} className="mr-2" style={{ color: getClassColor(cls.type) }} />
                    {cls.room}
                  </div>
                  <div className="flex items-center text-gray-300 text-xs">
                    <Users size={14} className="mr-2" style={{ color: getClassColor(cls.type) }} />
                    {cls.booked || 0}/{cls.maxCapacity} enrolled
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-700">
                  <span className="text-xs text-gray-400">Instructor: {cls.instructor}</span>
                </div>

                <button
                  onClick={() => handleWatchVideo(cls)}
                  className="w-full mt-3 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all text-sm"
                  style={{
                    background: `linear-gradient(135deg, ${getClassColor(cls.type)}, ${getClassColor(cls.type)}dd)`,
                    color: 'white'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = `0 10px 30px ${getClassColor(cls.type)}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Play size={20} fill="white" /> Watch Class
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-effect rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left p-4 text-gray-400 font-semibold">Class</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Type</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Instructor</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Date</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Time</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Room</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Capacity</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredClasses.map((cls) => (
                <tr key={cls._id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div style={{ color: getClassColor(cls.type) }}>{getClassIcon(cls.type)}</div>
                      <span className="text-white font-semibold">{cls.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: `${getClassColor(cls.type)}20`, color: getClassColor(cls.type) }}
                    >
                      {cls.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-gray-300">{cls.instructor}</td>
                  <td className="p-4 text-gray-300">{new Date(cls.date).toLocaleDateString()}</td>
                  <td className="p-4 text-gray-300">{cls.startTime} - {cls.endTime}</td>
                  <td className="p-4 text-gray-300">{cls.room}</td>
                  <td className="p-4 text-gray-300">{cls.booked || 0}/{cls.maxCapacity}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleWatchVideo(cls)}
                      className="px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all text-sm"
                      style={{
                        background: `linear-gradient(135deg, ${getClassColor(cls.type)}, ${getClassColor(cls.type)}dd)`,
                        color: 'white'
                      }}
                    >
                      <Play size={16} fill="white" /> Watch
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Video Modal */}
      {showVideoModal && selectedClass && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setShowVideoModal(false)}
        >
          <div
            className="glass-effect rounded-xl max-w-4xl w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-white">{selectedClass.name}</h2>
              <button
                onClick={() => setShowVideoModal(false)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            <div className="aspect-video bg-black rounded-lg overflow-hidden mb-4">
              {selectedClass.videoLink ? (
                <iframe
                  src={selectedClass.videoLink}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={selectedClass.name}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-900">
                  <div className="text-center p-8">
                    <Play size={64} className="mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-semibold mb-2">No video available for this class</p>
                    <p className="text-sm text-gray-500">The instructor hasn't uploaded a video yet.</p>
                    <p className="text-xs text-gray-600 mt-4">Video Link: {selectedClass.videoLink || 'Not provided'}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                <Calendar size={20} className="mx-auto mb-1" style={{ color: getClassColor(selectedClass.type) }} />
                <p className="text-gray-400">Date</p>
                <p className="text-white font-semibold">{new Date(selectedClass.date).toLocaleDateString()}</p>
              </div>
              <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                <Clock size={20} className="mx-auto mb-1" style={{ color: getClassColor(selectedClass.type) }} />
                <p className="text-gray-400">Time</p>
                <p className="text-white font-semibold">{selectedClass.startTime}</p>
              </div>
              <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                <MapPin size={20} className="mx-auto mb-1" style={{ color: getClassColor(selectedClass.type) }} />
                <p className="text-gray-400">Room</p>
                <p className="text-white font-semibold">{selectedClass.room}</p>
              </div>
              <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                <Users size={20} className="mx-auto mb-1" style={{ color: getClassColor(selectedClass.type) }} />
                <p className="text-gray-400">Enrolled</p>
                <p className="text-white font-semibold">{selectedClass.booked || 0}/{selectedClass.maxCapacity}</p>
              </div>
            </div>

            {selectedClass.description && (
              <div className="mt-4 p-4 bg-gray-800/50 rounded-lg">
                <h3 className="text-white font-semibold mb-2">About this class</h3>
                <p className="text-gray-300">{selectedClass.description}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Classes;
