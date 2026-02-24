// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /heists
// when not logged in --> to /login

import { Clock8 } from "lucide-react"

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          P<Clock8 className="logo" strokeWidth={2.75} />cket Heist
        </h1>
        <div>Tiny missions. Big office mischief.</div>
        <p>
          Welcome to Pocket Heist — the covert task manager built for teams who
          mean business (and a little chaos). Assign sneaky missions, track your
          crew&apos;s progress, and pull off the perfect office heist without
          leaving a trace.
        </p>
        <p>
          Whether you&apos;re orchestrating a surprise birthday cake delivery or
          coordinating the ultimate printer paper swap, Pocket Heist keeps your
          operations running smoothly, discreetly, and on time.
        </p>
      </div>
    </div>
  )
}
