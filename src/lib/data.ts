import subjectsData from '@/data/subjects.json';
import { Subject, Topic } from '@/types';

// Mock database functions
export async function getSubjects(): Promise<Subject[]> {
  // Simulate async
  return subjectsData as Subject[];
}

export async function getSubject(id: string): Promise<Subject | undefined> {
  const all = await getSubjects();
  return all.find(s => s.id === id);
}

export async function getTopic(subjectId: string, topicId: string): Promise<Topic | undefined> {
  const subject = await getSubject(subjectId);
  return subject?.topics.find(t => t.id === topicId);
}

export async function searchTopics(query: string): Promise<{ subject: Subject, topic: Topic }[]> {
  const all = await getSubjects();
  const results: { subject: Subject; topic: Topic }[] = [];
  
  if (!query) return [];
  const q = query.toLowerCase();

  for (const subject of all) {
    for (const topic of subject.topics) {
      if (topic.title.toLowerCase().includes(q) || topic.id.includes(q)) {
        results.push({ subject, topic });
      }
    }
  }
  return results;
}
