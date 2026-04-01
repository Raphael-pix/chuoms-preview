import React from "react";

import PrivacyData from "@/constants/policies.json";
import PrivacySidebar, { PrivacySection } from "@/components/PrivacySidebar";
import PrivacyContent, {
  PrivacyContentSection,
} from "@/components/PrivacyContent";

const PrivacyOfServicePage = () => {
  const sidebarSections: PrivacySection[] = PrivacyData.sections.map(
    (section) => ({
      id: section.id,
      title: section.title,
    }),
  );

  const contentSections: PrivacyContentSection[] = PrivacyData.sections;

  return (
    <div className="min-h-screen dark:bg-dark">
      <main className="mx-auto sm:px-6 lg:px-16 xl:px-20 py-8">
        <div className="lg:flex lg:gap-8">
          <PrivacySidebar sections={sidebarSections} className="" />

          <div className="flex-1 p-6 lg:p-8">
            <PrivacyContent
              sections={contentSections}
              effectiveDate={PrivacyData.effectiveDate}
              lastUpdated={PrivacyData.lastUpdated}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyOfServicePage;
