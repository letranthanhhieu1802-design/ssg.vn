import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CorporateDictionary, PageId } from '../data/translations';
import { PageHeader } from './PageHeader';
import { SsgLogo } from './SsgBrandElements';

interface ContactPageProps {
  t: CorporateDictionary;
  initialTopic?: string;
  onNavigate: (page: PageId) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ContactPage: React.FC<ContactPageProps> = ({
  t,
  initialTopic,
  onNavigate,
}) => {
  const [formState, setFormState] = useState({
    fullName: '',
    titleRole: '',
    companyName: '',
    email: '',
    phone: '',
    inquiryType: initialTopic || t.contactPage.fields.inquiryOptions[0],
    details: '',
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (
      initialTopic &&
      t.contactPage.fields.inquiryOptions.includes(initialTopic)
    ) {
      setFormState((prev) => ({ ...prev, inquiryType: initialTopic }));
    }
  }, [initialTopic, t.contactPage.fields.inquiryOptions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, boolean> = {};
    if (!formState.fullName.trim()) nextErrors.fullName = true;
    if (!formState.companyName.trim()) nextErrors.companyName = true;
    if (!formState.email.trim() || !formState.email.includes('@'))
      nextErrors.email = true;
    if (!formState.phone.trim()) nextErrors.phone = true;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormState({
      fullName: '',
      titleRole: '',
      companyName: '',
      email: '',
      phone: '',
      inquiryType: t.contactPage.fields.inquiryOptions[0],
      details: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="bg-[#F5F4F2] min-h-[75vh]">
      <PageHeader
        breadcrumbHome={t.breadcrumb.home}
        currentPageLabel={t.nav.contact}
        title={t.contactPage.pageTitle}
        subtitle={t.contactPage.pageSubtitle}
        onNavigateHome={() => onNavigate('home')}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Legal Profile & Corporate Office Directory */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-5 space-y-5"
          >
            <div>
              <h2 className="oracle-h2 text-[#161513]">
                {t.contactPage.directoryTitle}
              </h2>
              <div className="w-10 h-[3px] bg-[#007B94] mt-3" />
            </div>

            {/* Official SSG Business Card on Clean Solid Navy */}
            <div className="bg-[#0e1d2a] rounded-[8px] p-7 text-white space-y-3">
              <SsgLogo variant="negative" height={28} showTagline />
              <div className="pt-2">
                <h4 className="oracle-h4 text-white">
                  {t.contactPage.legalProfile.vietnameseName}
                </h4>
                <div className="oracle-meta text-[#70CDDD] font-medium mt-0.5">
                  {t.contactPage.legalProfile.englishName}
                </div>
              </div>
              <div className="pt-2.5 border-t border-white/12 oracle-meta text-[#D5E1EC] space-y-1">
                <div>
                  <span className="font-bold text-white">
                    {t.contactPage.legalProfile.taxIdLabel}:{' '}
                  </span>
                  <span className="tabular-nums">
                    {t.contactPage.legalProfile.taxIdValue}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-white">
                    {t.contactPage.legalProfile.foundedLabel}:{' '}
                  </span>
                  <span>{t.contactPage.legalProfile.foundedValue}</span>
                </div>
              </div>
            </div>

            {/* Ho Chi Minh City HQ (Lutaco Tower) */}
            <div className="redwood-card p-6 space-y-2">
              <h4 className="oracle-h4 text-[#161513]">
                {t.contactPage.hcmOffice.name}
              </h4>
              <div className="space-y-1.5 oracle-body text-[#3F3C38]">
                <div>{t.contactPage.hcmOffice.address}</div>
                <div>
                  <span className="font-bold text-[#161513]">Tel: </span>
                  <span className="tabular-nums font-bold text-[#007B94]">
                    {t.contactPage.hcmOffice.phone}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#161513]">Email: </span>
                  {t.contactPage.hcmOffice.email}
                </div>
              </div>
            </div>

            {/* Hanoi Office (Savina Building) */}
            <div className="redwood-card p-6 space-y-2">
              <h4 className="oracle-h4 text-[#161513]">
                {t.contactPage.hnOffice.name}
              </h4>
              <div className="space-y-1.5 oracle-body text-[#3F3C38]">
                <div>{t.contactPage.hnOffice.address}</div>
                <div>
                  <span className="font-bold text-[#161513]">Tel: </span>
                  <span className="tabular-nums">
                    {t.contactPage.hnOffice.phone}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#161513]">Email: </span>
                  {t.contactPage.hnOffice.email}
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="redwood-panel p-5 oracle-meta text-[#3F3C38] space-y-1">
              <div className="font-bold text-[#161513]">
                {t.contactPage.workingHoursLabel}
              </div>
              <div>{t.contactPage.workingHoursValue}</div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Quick Topics & Consultation Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-7 space-y-6"
          >
            {/* 7 Quick Topics */}
            <div className="redwood-panel p-6 space-y-3">
              <h4 className="oracle-h4 text-[#161513]">
                {t.contactPage.quickTopicsHeading}
              </h4>
              <p className="oracle-meta text-[#59554E]">
                {t.contactPage.quickTopicsDesc}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {t.contactPage.fields.inquiryOptions.map((topic, idx) => {
                  const isSelected = formState.inquiryType === topic;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setFormState((prev) => ({
                          ...prev,
                          inquiryType: topic,
                        }))
                      }
                      className={`px-3.5 py-2 oracle-meta text-left border rounded-[6px] transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#0e1d2a] text-white border-[#0e1d2a] font-semibold'
                          : 'bg-[#FAF9F7] text-[#3F3C38] border-[#E5E3DF] hover:border-[#007B94] hover:bg-white'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Form Container */}
            <div className="redwood-panel p-8">
              <div className="pb-6 mb-6 border-b border-[#ECE9E2]">
                <h2 className="oracle-h2 text-[#161513]">
                  {t.contactPage.formTitle}
                </h2>
                <div className="w-8 h-[2px] bg-[#007B94] my-3" />
                <p className="oracle-body text-[#59554E]">
                  {t.contactPage.formDesc}
                </p>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.32, ease: EASE_OUT },
                    }}
                    exit={{
                      opacity: 0,
                      y: -4,
                      transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                    }}
                    className="py-10 px-6 rounded-[6px] bg-[#FAF9F7] border border-[#E5E3DF] space-y-4"
                  >
                    <h3 className="oracle-h3 text-[#161513]">
                      {t.contactPage.confirmation.heading}
                    </h3>
                    <p className="oracle-body text-[#3F3C38]">
                      {t.contactPage.confirmation.body}
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="oracle-btn text-white bg-[#0e1d2a] hover:bg-[#14233a] transition-colors cursor-pointer"
                      >
                        {t.contactPage.confirmation.newInquiry}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: 1,
                      transition: { duration: 0.3, ease: EASE_OUT },
                    }}
                    exit={{
                      opacity: 0,
                      transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                    }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block oracle-meta font-bold text-[#161513] mb-1.5">
                          {t.contactPage.fields.fullName} *
                        </label>
                        <input
                          type="text"
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              fullName: e.target.value,
                            })
                          }
                          className={`w-full px-3.5 py-2.5 oracle-body border rounded-[6px] bg-[#FAF9F7] focus:bg-white focus:outline-hidden focus:border-[#161513] ${
                            errors.fullName
                              ? 'border-[#007B94] bg-[#F3F8FA]'
                              : 'border-[#D5D0C6]'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block oracle-meta font-bold text-[#161513] mb-1.5">
                          {t.contactPage.fields.titleRole}
                        </label>
                        <input
                          type="text"
                          value={formState.titleRole}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              titleRole: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 oracle-body border border-[#D5D0C6] rounded-[6px] bg-[#FAF9F7] focus:bg-white focus:outline-hidden focus:border-[#161513]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block oracle-meta font-bold text-[#161513] mb-1.5">
                        {t.contactPage.fields.companyName} *
                      </label>
                      <input
                        type="text"
                        value={formState.companyName}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            companyName: e.target.value,
                          })
                        }
                        className={`w-full px-3.5 py-2.5 oracle-body border rounded-[6px] bg-[#FAF9F7] focus:bg-white focus:outline-hidden focus:border-[#161513] ${
                          errors.companyName
                            ? 'border-[#007B94] bg-[#F3F8FA]'
                            : 'border-[#D5D0C6]'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block oracle-meta font-bold text-[#161513] mb-1.5">
                          {t.contactPage.fields.email} *
                        </label>
                        <input
                          type="email"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              email: e.target.value,
                            })
                          }
                          className={`w-full px-3.5 py-2.5 oracle-body border rounded-[6px] bg-[#FAF9F7] focus:bg-white focus:outline-hidden focus:border-[#161513] ${
                            errors.email
                              ? 'border-[#007B94] bg-[#F3F8FA]'
                              : 'border-[#D5D0C6]'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block oracle-meta font-bold text-[#161513] mb-1.5">
                          {t.contactPage.fields.phone} *
                        </label>
                        <input
                          type="tel"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              phone: e.target.value,
                            })
                          }
                          className={`w-full px-3.5 py-2.5 oracle-body border rounded-[6px] bg-[#FAF9F7] focus:bg-white focus:outline-hidden focus:border-[#161513] ${
                            errors.phone
                              ? 'border-[#007B94] bg-[#F3F8FA]'
                              : 'border-[#D5D0C6]'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block oracle-meta font-bold text-[#161513] mb-1.5">
                        {t.contactPage.fields.inquiryType}
                      </label>
                      <select
                        value={formState.inquiryType}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            inquiryType: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 oracle-body border border-[#D5D0C6] rounded-[6px] bg-[#FAF9F7] focus:bg-white focus:outline-hidden focus:border-[#161513] cursor-pointer"
                      >
                        {t.contactPage.fields.inquiryOptions.map((opt, idx) => (
                          <option key={idx} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block oracle-meta font-bold text-[#161513] mb-1.5">
                        {t.contactPage.fields.details}
                      </label>
                      <textarea
                        rows={4}
                        value={formState.details}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            details: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 oracle-body border border-[#D5D0C6] rounded-[6px] bg-[#FAF9F7] focus:bg-white focus:outline-hidden focus:border-[#161513] resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="oracle-btn text-white bg-[#0e1d2a] hover:bg-[#14233a] transition-colors cursor-pointer"
                      >
                        {t.contactPage.fields.submit}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
