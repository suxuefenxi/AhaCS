import { getTopic, getSubject } from '@/lib/data';
import { notFound } from 'next/navigation';
import { VisualizationView } from '@/components/VisualizationView';

export default async function TopicPage({ params }: { params: Promise<{ subjectId: string, topicId: string }> }) {
  const { subjectId, topicId } = await params;
  const topic = await getTopic(subjectId, topicId);
  const subject = await getSubject(subjectId);

  if (!topic || !subject) {
    notFound();
  }

  return <VisualizationView topic={topic} subject={subject} />;
}

