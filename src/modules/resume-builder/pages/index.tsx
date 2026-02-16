import { ResumeProvider } from '@rb/context/ResumeContext'
import { TemplateProvider } from '@rb/context/TemplateContext'
import { ArtifactProvider } from '@rb/context/ArtifactContext'
import { HomePage } from '../pages-internal/HomePage'
import { BuilderPage } from '../pages-internal/BuilderPage'
import { PreviewPage } from '../pages-internal/PreviewPage'

const ResumeProviders = ({ children }: { children: React.ReactNode }) => (
  <ResumeProvider>
    <TemplateProvider>
      <ArtifactProvider>
        {children}
      </ArtifactProvider>
    </TemplateProvider>
  </ResumeProvider>
)

export function ResumeBuilderHome() {
  return (
    <ResumeProviders>
      <HomePage />
    </ResumeProviders>
  )
}

export function ResumeBuilderCreate() {
  return (
    <ResumeProviders>
      <BuilderPage />
    </ResumeProviders>
  )
}

export function ResumeBuilderPreview() {
  return (
    <ResumeProviders>
      <PreviewPage />
    </ResumeProviders>
  )
}
