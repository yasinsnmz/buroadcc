import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Users } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image_url: string;
  display_order: number;
}

export default function Team() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeamMembers();
  }, []);

  const loadTeamMembers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('display_order');

    if (!error && data) {
      setTeamMembers(data);
      if (data.length > 0) {
        setSelectedMember(data[0]);
      }
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <section id="team" className="py-12 sm:py-16 md:py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center text-[#1e3a5f]">Yükleniyor...</div>
        </div>
      </section>
    );
  }

  if (teamMembers.length === 0) {
    return null;
  }

  return (
    <section id="team" className="py-12 sm:py-16 md:py-20 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-block p-2 sm:p-3 bg-[#b8956a] rounded-full mb-3 sm:mb-4">
            <Users className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#1e3a5f]" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-3 sm:mb-4 px-2">Kadromuz</h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-[#b8956a] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 md:gap-8">
          <div className="lg:col-span-3 bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#1e3a5f] mb-4 sm:mb-6">Kadromuz</h3>
            <div className="space-y-2">
              {teamMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-300 text-sm sm:text-base ${
                    selectedMember?.id === member.id
                      ? 'bg-[#b8956a] text-white font-semibold'
                      : 'bg-[#f8f9fa] text-[#1e3a5f] hover:bg-[#f5f5f5]'
                  }`}
                >
                  {member.name}
                </button>
              ))}
            </div>
          </div>

          {selectedMember && (
            <div className="lg:col-span-9 bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 p-4 sm:p-6 md:p-8">
                <div className="md:col-span-1">
                  {selectedMember.image_url ? (
                    <img
                      src={selectedMember.image_url}
                      alt={selectedMember.name}
                      className="w-full h-auto rounded-lg shadow-md object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[3/4] bg-[#f5f5f5] rounded-lg shadow-md flex items-center justify-center">
                      <Users className="w-24 h-24 text-[#b8956a]" />
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <h3 className="text-3xl font-bold text-[#1e3a5f] mb-2">
                    {selectedMember.name}
                  </h3>
                  <p className="text-xl text-[#b8956a] font-semibold mb-6">
                    {selectedMember.title}
                  </p>
                  <div className="text-[#3d5f87] leading-relaxed whitespace-pre-wrap">
                    {selectedMember.bio}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
