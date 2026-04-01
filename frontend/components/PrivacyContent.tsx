import React from "react";

export interface PrivacyContentSection {
  id: string;
  title: string;
  content: string | string[];
  subsections?: {
    id: string;
    title: string;
    content: string | string[];
  }[];
}

interface PrivacyContentProps {
  sections: PrivacyContentSection[];
  effectiveDate: string;
  lastUpdated: string;
  className?: string;
}

const PrivacyContent: React.FC<PrivacyContentProps> = ({
  sections,
  effectiveDate,
  lastUpdated,
  className = "",
}) => {
  const renderContent = (content: string | string[]) => {
    if (Array.isArray(content)) {
      return content.map((paragraph, index) => (
        <p
          key={index}
          className="mb-3 leading-relaxed text-dark-80 dark:text-white-80 text-sm sm:text-base"
        >
          {paragraph}
        </p>
      ));
    }

    return (
      <p className="mb-3 leading-relaxed text-dark-80 dark:text-white-80 text-sm sm:text-base">
        {content}
      </p>
    );
  };

  return (
    <article className={`flex-1 max-w-none ${className}`}>
      {/* Header */}
      <div className="mb-10 pb-6 border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-2xl sm:text-3xl font-semibold text-dark dark:text-white mb-4">
          Privacy Policy
        </h1>

        <div className="flex flex-col sm:flex-row gap-3 text-sm text-dark-60 dark:text-white-60">
          <div>
            <span className="font-medium text-dark dark:text-white">
              Effective Date:
            </span>{" "}
            {effectiveDate}
          </div>
          <div>
            <span className="font-medium text-dark dark:text-white">
              Last Updated:
            </span>{" "}
            {lastUpdated}
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-10">
        {sections.map((section, sectionIndex) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="text-lg sm:text-xl font-semibold text-dark dark:text-white mb-3">
              {sectionIndex + 1}. {section.title}
            </h2>

            <div className="mb-5">{renderContent(section.content)}</div>

            {section.subsections && (
              <div className="space-y-6 ml-4 border-l border-gray-200 dark:border-gray-800 pl-4">
                {section.subsections.map((subsection, subsectionIndex) => (
                  <div
                    key={subsection.id}
                    id={subsection.id}
                    className="scroll-mt-24"
                  >
                    <h3 className="text-base sm:text-lg font-medium text-dark dark:text-white mb-2">
                      {sectionIndex + 1}.{subsectionIndex + 1}{" "}
                      {subsection.title}
                    </h3>

                    <div>{renderContent(subsection.content)}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </article>
  );
};

export default PrivacyContent;
