'use client';
import Content from '@/components/logged/Content';
import Header from '@/components/logged/Header';
import Heading from '@/components/logged/Heading';
import ProjectCard from '@/components/logged/projects/ProjectCard';
import WindowBox from '@/components/logged/WindowBox';
import { getProjects } from '@/helpers/projects';
import { ProjectProps } from '@/types/logged/projects/projectProps';
import { useEffect, useState } from 'react';
import ArrowRightImage from '../../public/arrow_right_alt.svg';
import CustomButtonText from '@/components/logged/CustomButtonText';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectProps[] | null>(null);
  useEffect(() => {
    const getData = async () => {
      const projects: any | null = await getProjects();
      setProjects(projects.data);
    };
    getData();
  }, []);

  return (
    <WindowBox>
      <Header title="Dashboard" />
      <Content flexCol="flex-col">
        <div className="flex justify-between items-center">
          <Heading
            label={projects?.length}
            type="h2"
            title={'Progetti attivi'}
            letterSpacing="tracking-[0px]"
          />
          <div className="flex items-center">
            <CustomButtonText
              onCLick={() => router.push('/projects')}
              childrenRight={true}
              textButton="Vai a tutti i progetti"
            >
              <ArrowRightImage className="w-[11.25px] h-[8.48px] fill-indigo_base" />
            </CustomButtonText>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-[30px]">
          {projects &&
            projects.map((item, i) => {
              return (
                <ProjectCard
                  key={i}
                  name={item.name}
                  cupCode={item.cup}
                  totalAmount={item.amount}
                  lentiniAmount={
                    item.quotes.length !== 0 ? item.quotes[0].amount : undefined
                  }
                  carlentiniAmount={
                    item.quotes.length !== 0 ? item.quotes[1].amount : undefined
                  }
                  francofonteAmount={
                    item.quotes.length !== 0 ? item.quotes[2].amount : undefined
                  }
                />
              );
            })}
        </div>
      </Content>
    </WindowBox>
  );
}
