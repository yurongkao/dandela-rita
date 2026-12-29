export default function Home() {
  const tasks = [
    {
      id: "QA-A",
      label: "Task QA-A",
      account: "Account A",
      terminal: "Terminal A",
      expectedOutput: "QA-A-OK",
      status: "Pending operator approval",
    },
    {
      id: "QA-B",
      label: "Task QA-B",
      account: "Account B",
      terminal: "Terminal B",
      expectedOutput: "QA-B-OK",
      status: "Pending operator approval",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-2xl space-y-10">

        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-block rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
            Stage 7 QA
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Two-User Execution Smoke Test
          </h1>
          <p className="text-gray-400 text-base max-w-lg mx-auto">
            Two accounts. Two Terminal installations. One shared QA project instance.
            Each task is dispatched once per account after operator approval.
          </p>
        </div>

        {/* Task cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="rounded-2xl border border-gray-800 bg-gray-900 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">
                  {task.id}
                </span>
                <span className="rounded-full bg-yellow-900/50 px-2 py-0.5 text-xs text-yellow-300 font-medium">
                  {task.status}
                </span>
              </div>

              <h2 className="text-lg font-semibold text-white">{task.label}</h2>

              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500">Assigned to</dt>
                  <dd className="text-gray-200 font-medium">{task.account}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Executed by</dt>
                  <dd className="text-gray-200 font-medium">{task.terminal}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Expected output</dt>
                  <dd className="font-mono text-green-400 font-semibold">{task.expectedOutput}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Acceptance checklist */}
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
            Acceptance Criteria
          </h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex gap-2">
              <span className="text-indigo-400 mt-0.5">①</span>
              Both accounts open Tasks in the same QA project instance.
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-400 mt-0.5">②</span>
              QA-A dispatched to Account A; QA-B dispatched to Account B. Distinct execution request IDs recorded.
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-400 mt-0.5">③</span>
              Terminal A returns <span className="font-mono text-green-400">QA-A-OK</span>; Terminal B returns <span className="font-mono text-green-400">QA-B-OK</span>. No repository edits required.
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-400 mt-0.5">④</span>
              Results, assignees, request IDs, installation IDs, App release, and Terminal versions verified and recorded.
            </li>
          </ul>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-600">
          Stage 7 QA · Mock labels only · No credentials or live account data
        </p>

      </div>
    </main>
  );
}
