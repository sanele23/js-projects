import React from 'react';
import Card from '../components/ui/Card'
import UsageBar from '../components/usage/UsageBar';
import { IconDocument, IconGraph } from '../icons/index';
import Button from '@/components/ui/Button';

export default function Dashboard() {
  return (
    <section className="bg-white rounded-xl container-glass p-8">
      <h1 className="text-3xl font-semibold text-gray-900">Welcome back, Sanele!</h1>
      <p className="mt-2 text-gray-600">You have <strong>3 resume tailor credits</strong> left this week.</p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Resume Builder Card */}
        <Card title="Resume Builder">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border">
              <IconDocument />
            </div>
            <p className="leading-relaxed">
              Upload or build a resume using AI assistance and guided templates
            </p>
          </div>
        </Card>
        {/* Tailor Resume Card */}
        <Card title="Tailor Resume">
          <p className="text-gray-700 dark:text-gray-300 mb-5">Tailor your resume and cover letter to a specific job description</p>
          
          <div>
            <Button type='button' variant='primary'>Tailor Resume</Button>
          </div>
          

        </Card>
        <Card title="Paste Job Description">
          <div className="border rounded-lg p-4 bg-gray-50 text-gray-500">Paste job posting here →</div>
          <p className="flex items-start gap-4">AI parses and extracts key skills and requirements</p>
        </Card>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Job Insights">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center border bg-white"><IconGraph /></div>
            <p className="flex items-start gap-4">Search for jobs and view key requirements and skills</p>
          </div>
        </Card>
        <Card title="Usage Tracker">
          <p className="flex items-start gap-4">Track your weekly usage</p>
          <UsageBar value={40} label="2/5 tailors used this week" />
        </Card>
        <Card title="Usage Tracker">
          <UsageBar value={60} label="2/5 tailors used this week" />
          <p className="text-gray-600 dark:text-gray-400">You're on track to use all your credits this week!</p>
        </Card>
      </div>
    </section>
  );
}