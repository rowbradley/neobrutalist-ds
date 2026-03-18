"use client";

import { useState } from "react";
import { CategoryLayout } from "@/components/showcase/CategoryLayout";
import { Section } from "@/components/showcase/Section";
import { ComponentDemo } from "@/components/showcase/ComponentDemo";
import { LoadingSpinner } from "@/components/feedback/LoadingSpinner";
import { ProgressBar } from "@/components/feedback/ProgressBar";
import { ProgressDots } from "@/components/feedback/ProgressDots";
import { Toast } from "@/components/feedback/Toast";
import { Alert } from "@/components/feedback/Alert";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Skeleton, CardSkeleton } from "@/components/feedback/Skeleton";
import { StepIndicator } from "@/components/feedback/StepIndicator";
import { Button } from "@/components/primitives/Button";
import { Search, FileQuestion } from "lucide-react";

export default function FeedbackPage() {
  const [toasts, setToasts] = useState({ success: true, error: true, warning: true, info: true });

  return (
    <CategoryLayout
      title="Feedback"
      description="Loading states, progress indicators, notifications, and empty states. The pulsing blocks spinner is ported directly from the skill builder."
      tags={["Spinner", "Progress", "Toast", "Alert", "Skeleton", "StepIndicator"]}
    >
      <Section title="Loading Spinner" description="Three pulsing blocks — the skill builder's signature loading pattern.">
        <ComponentDemo label="Default" bg="muted">
          <LoadingSpinner message="Generating your path..." />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Small">
          <LoadingSpinner size="sm" message="Loading..." />
        </ComponentDemo>
      </Section>

      <Section title="Progress Bar" description="Determinate and indeterminate modes with colored variants.">
        <ComponentDemo label="Determinate">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <ProgressBar value={25} showLabel />
            <ProgressBar value={60} showLabel color="var(--color-secondary)" />
            <ProgressBar value={90} showLabel color="var(--color-success)" />
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Indeterminate">
          <div style={{ width: "100%" }}>
            <ProgressBar value={0} indeterminate />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Progress Dots" description="Expanding coral dot for the active step. Ported from the skill builder's wizard nav.">
        <ComponentDemo label="Progress Dots">
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <ProgressDots steps={9} current={0} />
            <ProgressDots steps={9} current={3} />
            <ProgressDots steps={9} current={6} />
            <ProgressDots steps={5} current={2} />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Step Indicator" description="Numbered circles with connecting lines. Richer than dots — shows labels and completion state.">
        <ComponentDemo label="Step Indicator">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
            <StepIndicator
              steps={[{ label: "Profile" }, { label: "Goals" }, { label: "Experience" }, { label: "Review" }]}
              current={1}
            />
            <StepIndicator
              steps={[{ label: "Profile" }, { label: "Goals" }, { label: "Experience" }, { label: "Review" }]}
              current={3}
            />
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Toast" description="Slide-in notifications with left border accent. Four severity levels.">
        <ComponentDemo label="Variants">
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", width: "100%" }}>
            {toasts.success && <Toast message="Path saved successfully." variant="success" duration={0} onClose={() => setToasts(t => ({ ...t, success: false }))} />}
            {toasts.error && <Toast message="Failed to generate path. Please try again." variant="error" duration={0} onClose={() => setToasts(t => ({ ...t, error: false }))} />}
            {toasts.warning && <Toast message="Your session will expire in 5 minutes." variant="warning" duration={0} onClose={() => setToasts(t => ({ ...t, warning: false }))} />}
            {toasts.info && <Toast message="New courses have been added to the catalog." variant="info" duration={0} onClose={() => setToasts(t => ({ ...t, info: false }))} />}
            {!Object.values(toasts).some(Boolean) && (
              <Button variant="secondary" size="sm" onClick={() => setToasts({ success: true, error: true, warning: true, info: true })}>
                Reset Toasts
              </Button>
            )}
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Alert" description="Inline banners with left border accent. Expanding the skill builder's info-banner pattern.">
        <ComponentDemo label="Variants">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            <Alert variant="info" title="Course catalog updated">
              127 courses are now available, including 3 new additions this week.
            </Alert>
            <Alert variant="success" title="Path generated">
              Your personalized learning path has been created with 12 courses.
            </Alert>
            <Alert variant="warning">
              Some courses in your path may have prerequisite requirements.
            </Alert>
            <Alert variant="error" title="Generation failed">
              We couldn&apos;t generate a path with your current constraints. Try adjusting your time budget.
            </Alert>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Skeleton" description="Pulsing placeholder blocks with 2px bordered variants. The neobrutalist loading state.">
        <ComponentDemo label="Primitives">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="70%" />
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Card Skeleton" bg="muted">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)", width: "100%" }}>
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Mixed">
          <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
            <Skeleton variant="circle" width="40px" height="40px" />
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", flex: 1 }}>
              <Skeleton variant="text" width="120px" />
              <Skeleton variant="text" width="200px" />
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Empty State" description="Centered message for empty views. Optional icon and action.">
        <ComponentDemo label="With Action" bg="muted">
          <EmptyState
            icon={<Search size={24} />}
            title="No results found"
            description="Try adjusting your search terms or filters to find what you're looking for."
            action={<Button variant="secondary" size="sm">Clear Filters</Button>}
          />
        </ComponentDemo>
        <div style={{ height: "var(--space-4)" }} />
        <ComponentDemo label="Simple" bg="muted">
          <EmptyState
            icon={<FileQuestion size={24} />}
            title="No courses yet"
            description="Start building your path to see courses appear here."
          />
        </ComponentDemo>
      </Section>
    </CategoryLayout>
  );
}
