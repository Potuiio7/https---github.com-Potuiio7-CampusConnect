import { Megaphone, CalendarDays, FileText } from 'lucide-react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AnnouncementCard, type Announcement } from '@/components/AnnouncementCard';

const announcements: Announcement[] = [
  {
    id: '1',
    category: 'Events',
    title: 'Annual Sports Day 2024',
    author: 'Mr. John Doe, Sports Coordinator',
    date: '2024-09-15T09:00:00Z',
    content: 'Get ready for a day of thrilling athletic competition! The Annual Sports Day will be held on the school grounds. All students are encouraged to participate. Parents are welcome to cheer on the participants.',
    icon: CalendarDays,
  },
  {
    id: '2',
    category: 'Exam Timetables',
    title: 'Mid-Term Exam Schedule',
    author: 'Admin Office',
    date: '2024-09-10T14:00:00Z',
    content: 'The mid-term examination schedule for all grades has been released. Please check the attached document for detailed timings and subjects. Students are advised to prepare accordingly.',
    icon: FileText,
  },
  {
    id: '3',
    category: 'General Updates',
    title: 'PTA Meeting Announcement',
    author: 'Principal\'s Office',
    date: '2024-09-08T11:30:00Z',
    content: 'A Parent-Teacher Association (PTA) meeting will be held this Saturday to discuss the upcoming school year. Your presence and valuable input are highly appreciated. The meeting will take place in the main auditorium.',
    icon: Megaphone,
  },
  {
    id: '4',
    category: 'Events',
    title: 'Science Fair Submissions Open',
    author: 'Science Department',
    date: '2024-09-05T16:00:00Z',
    content: 'We are excited to announce the annual Science Fair! Students can now submit their project proposals. The deadline for submission is October 1st. Let your creativity and scientific curiosity shine!',
    icon: CalendarDays,
  },
  {
    id: '5',
    category: 'General Updates',
    title: 'School Reopens Next Week',
    author: 'Admin Office',
    date: '2024-09-02T10:00:00Z',
    content: 'This is a reminder that the school will reopen for the new academic session on Monday, September 9th. We look forward to welcoming all our students back.',
    icon: Megaphone,
  },
];

export default function DashboardPage() {
  const categories = ['All', ...Array.from(new Set(announcements.map((a) => a.category)))];

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <Tabs defaultValue="All" className="space-y-4">
        <TabsList>
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value="All" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {announcements.map((announcement) => (
              <AnnouncementCard key={announcement.id} announcement={announcement} />
            ))}
          </div>
        </TabsContent>
        {categories.filter(c => c !== 'All').map((category) => (
          <TabsContent key={category} value={category} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {announcements
                .filter((a) => a.category === category)
                .map((announcement) => (
                  <AnnouncementCard key={announcement.id} announcement={announcement} />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
