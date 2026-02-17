import { Link } from 'react-router-dom'
import { Card } from '@/components'
import { Button } from '@/components'
import { FileText, Edit, Plus } from 'lucide-react'

export function ResumeVersionsPage() {
  const versions = [
    { id: 'v1', name: 'Resume v1 (Fresher)' },
    { id: 'v2', name: 'Resume v2 (Frontend)' },
    { id: 'v3', name: 'Resume v3 (Full Stack)' },
  ]

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Resume versions</h1>
          <p className="text-gray-600 mt-1">Manage multiple resumes and attach them to different jobs.</p>
        </div>
        <Link to="/resume-builder/create">
          <Button>New resume (editor)</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {versions.map((v) => (
          <Card key={v.id} className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                <FileText className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{v.name}</h3>
                <p className="text-sm text-gray-500">Edit in builder to add content</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link to={`/resume-builder/create?version=${v.id}`}>
                <Button variant="secondary">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </Link>
              <Link to={`/resume-builder/preview?version=${v.id}`}>
                <Button variant="ghost">Preview</Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      <Card className="border-dashed border-2 border-gray-200 bg-gray-50/50">
        <Link to="/resume-builder/create" className="flex items-center gap-3 text-gray-600 hover:text-indigo-600">
          <Plus className="w-5 h-5" />
          <span className="font-medium">Add another version</span>
        </Link>
      </Card>
    </div>
  )
}
