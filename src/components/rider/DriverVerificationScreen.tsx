import React, { useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RiderTopBar } from './RiderTopBar';

const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];

export const DriverVerificationScreen: React.FC = () => {
  const {
    riderProfile,
    kycDocuments,
    uploadKycDocument,
    refreshKycStatus,
    navigate,
    showToast,
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [targetDocId, setTargetDocId] = useState<string | null>(null);

  const verifiedCount = kycDocuments.filter((d) => d.status === 'verified').length;
  const uploadedCount = kycDocuments.filter((d) => d.status !== 'not_uploaded').length;
  const isVerifiedPartner = riderProfile.verificationStatus === 'verified';

  const triggerUploadForDoc = (docId: string) => {
    setTargetDocId(docId);
    fileInputRef.current?.click();
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !targetDocId) return;

    const lowerName = file.name.toLowerCase();
    const isAllowed = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

    if (!isAllowed) {
      showToast(
        'Accepted: PDF, JPG, or PNG. Word, Publisher, and other document types are not allowed.',
        'danger'
      );
      return;
    }

    uploadKycDocument(targetDocId, file.name);
    setTargetDocId(null);
  };

  return (
    <div className="min-h-full bg-light-background pb-28 lg:pb-10">
      <RiderTopBar backTo="rider-profile" backLabel="Back to Rider Profile" />

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        onChange={handleFileSelected}
        className="hidden"
      />

      <main className="px-gutter-lg pt-gutter-lg max-w-3xl mx-auto flex flex-col gap-gutter-lg">
        {/* Header */}
        <section className="flex flex-col gap-gutter-xs">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-light-on-primary-container">
              KYC COMPLIANCE · {uploadedCount}/6 UPLOADED
            </span>
            <span
              className={`px-gutter-md py-1 rounded-full font-label text-label-md inline-flex items-center gap-1.5 whitespace-nowrap ${
                isVerifiedPartner
                  ? 'bg-success-bg text-success-text'
                  : 'bg-brand-peach text-light-on-primary-container border border-brand-border-accent'
              }`}
            >
              <span className="material-symbols-rounded text-[16px]" aria-hidden="true">
                {isVerifiedPartner ? 'verified' : 'hourglass_top'}
              </span>
              <span>
                {isVerifiedPartner ? 'Verified Partner ✓' : 'Pending Admin Approval'}
              </span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background">
            Driver verification
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Upload the documents below to get verified. You can only accept rides after an admin
            approves you.
          </p>
        </section>

        {/* Format Helper Notice */}
        <div className="bg-brand-peach/70 border border-brand-border-accent rounded-lg p-gutter-md flex items-start gap-gutter-sm">
          <span
            className="material-symbols-rounded text-[20px] text-light-on-primary-container shrink-0 mt-0.5"
            aria-hidden="true"
          >
            description
          </span>
          <p className="font-body text-body-sm text-light-on-primary-container">
            Accepted: PDF, JPG, or PNG. Word, Publisher, and other document types are not allowed.
          </p>
        </div>

        {/* 6-Row Document Checklist Card */}
        <section
          aria-label="Driver KYC document checklist"
          className="bg-light-surface border border-light-outline-variant rounded-lg shadow-sm divide-y divide-light-outline-variant overflow-hidden"
        >
          {kycDocuments.map((doc, idx) => {
            const statusLabel =
              doc.status === 'verified'
                ? 'Verified'
                : doc.status === 'uploaded'
                ? 'Uploaded'
                : 'Not uploaded';

            const statusClasses =
              doc.status === 'verified'
                ? 'bg-success-bg text-success-text'
                : doc.status === 'uploaded'
                ? 'bg-brand-peach text-light-on-primary-container border border-brand-border-accent'
                : 'bg-light-surface-input text-light-on-surface-variant';

            return (
              <div
                key={doc.id}
                className="p-gutter-md sm:p-gutter-lg flex flex-wrap sm:flex-nowrap items-center justify-between gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-md min-w-0 flex-1">
                  <span
                    className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 ${
                      doc.status === 'verified'
                        ? 'bg-success-bg text-success-text'
                        : doc.status === 'uploaded'
                        ? 'bg-brand-apricot text-light-on-primary-container'
                        : 'bg-light-surface-subtle text-light-on-surface-variant border border-light-outline-variant'
                    }`}
                  >
                    <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                      {doc.status === 'verified'
                        ? 'verified'
                        : doc.status === 'uploaded'
                        ? 'task'
                        : 'upload_file'}
                    </span>
                  </span>

                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h2 className="font-title text-title-md text-light-on-surface">
                      {idx + 1}. {doc.title}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {doc.fileName ? doc.fileName : 'PDF, JPG, or PNG up to 10 MB'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm shrink-0 w-full sm:w-auto justify-end">
                  <span
                    className={`px-gutter-md py-1 rounded-full font-label text-label-sm whitespace-nowrap ${statusClasses}`}
                  >
                    {statusLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => triggerUploadForDoc(doc.id)}
                    className="min-h-[44px] px-gutter-md bg-light-surface text-light-on-primary-container border border-brand-border-accent rounded font-label text-label-md inline-flex items-center justify-center gap-1.5 hover:bg-brand-peach transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
                  >
                    <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                      upload_file
                    </span>
                    <span>{doc.status === 'not_uploaded' ? 'Upload' : 'Replace'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
          <button
            type="button"
            onClick={refreshKycStatus}
            className="flex-1 min-h-[48px] px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-light-secondary hover:text-light-on-secondary transition-all duration-state-change active:scale-[0.98] whitespace-nowrap"
          >
            <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
              refresh
            </span>
            <span>
              {verifiedCount === 6 ? 'Refresh status (6/6 Verified)' : 'Refresh status'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('rider-dashboard')}
            className="min-h-[48px] px-gutter-lg py-gutter-md bg-light-surface text-light-on-surface border border-light-outline-variant rounded font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-brand-peach transition-all duration-state-change active:scale-[0.97] whitespace-nowrap"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
              dashboard
            </span>
            <span>Rider Dashboard</span>
          </button>
        </div>
      </main>
    </div>
  );
};
