import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components'

const BASE = '/placement-ready'

export function PlacementRediProof() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Proof</h1>
        <p className="text-gray-600 mt-1">Submit Lovable, GitHub, and deployed URLs.</p>
      </div>
      <Card>
        <CardContent className="py-8 text-center text-gray-600">
          <p>Provide your project link, repository link, and live deployment URL for verification.</p>
          <Link to={BASE} className="mt-4 inline-block text-primary hover:text-primary-hover font-medium">
            ← Back to Placement Ready
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
