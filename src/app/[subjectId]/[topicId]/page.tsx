import { getTopic, getSubject, getSubjects } from '@/lib/data';
import { notFound } from 'next/navigation';
import { VisualizationView } from '@/components/VisualizationView';

// 必须添加此函数，告诉 Next.js 在构建时生成哪些静态页面
export async function generateStaticParams() {
  const subjects = await getSubjects();
  
  // 生成所有可能的路径组合 [subjectId, topicId]
  const paths = [];
  for (const subject of subjects) {
    for (const topic of subject.topics) {
      paths.push({
        subjectId: subject.id,
        topicId: topic.id,
      });
    }
  }
  return paths;
}

export default async function TopicPage({ params }: { params: Promise<{ subjectId: string, topicId: string }> }) {
  const { subjectId, topicId } = await params;
  const topic = await getTopic(subjectId, topicId);
  const subject = await getSubject(subjectId);

  if (!topic || !subject) {
    notFound();
  }

  return <VisualizationView topic={topic} subject={subject} />;
}

