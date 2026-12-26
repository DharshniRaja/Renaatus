import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main>
      <p>404</p>
      <h1>This page has not been built yet.</h1>
      <p>Return to Renaatus and continue exploring.</p>
      <Link to="/">Return home</Link>
    </main>
  )
}
