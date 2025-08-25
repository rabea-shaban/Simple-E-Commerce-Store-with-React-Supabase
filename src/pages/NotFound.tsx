import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gray-100">
      <h1 className="text-4xl font-bold text-gray-700">404</h1>
      <p className="text-lg mt-2 text-gray-500">Page not found</p>
      <Link to="/" className="mt-4 px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800">Go Home</Link>
    </div>
  )
}