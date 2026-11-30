/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {MotionConfig} from 'motion/react';
import {AboutAuthorSection} from './components/AboutAuthorSection';
import {HeroSection} from './components/HeroSection';
import {PageLoader} from './components/MotionPrimitives';
import {Navbar} from './components/Navbar';
import {ProposalAttributionFooter} from './components/ProposalAttributionFooter';
import {ProposalCoreSections} from './components/ProposalCoreSections';
import {ProposalOperationsSections} from './components/ProposalOperationsSections';
import {StudentSafetyReportingSection} from './components/StudentSafetyReportingSection';
import {TeacherCourseFeedbackSection} from './components/TeacherCourseFeedbackSection';
import {CampusTransportationSection} from './components/CampusTransportationSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-white text-[#1E293B]">
        <PageLoader />
        <Navbar />
        <main>
          <HeroSection />
          <ProposalCoreSections />
          <TeacherCourseFeedbackSection />
          <StudentSafetyReportingSection />
          <CampusTransportationSection />
          <ProposalOperationsSections />
          <AboutAuthorSection />
        </main>
        <ProposalAttributionFooter />
      </div>
    </MotionConfig>
  );
}
