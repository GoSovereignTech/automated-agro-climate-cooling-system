import React, { useState } from 'react'

// Starting scaffold only — not wired into App.jsx's view switch yet.
// Guessed shape (administrator identity + agency, for vetting who gets
// console access) based on the folder name; tell me the real fields you
// want and I'll fill this in and hook it into the router.
const INITIAL_FORM = {
  fullName: '',
  role: '',
  agency: '',
  region: '',
  justification: '',
}

export default function AdminVettingForm() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
        <div className="max-w-md text-center space-y-2">
          <h2 className="text-xl font-serif">Request submitted</h2>
          <p className="text-sm text-neutral-400">
            {form.fullName || 'This request'} is pending review before console access is granted.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
        <h2 className="text-xl font-serif mb-2">Administrator Access Request</h2>

        {[
          ['fullName', 'Full name'],
          ['role', 'Role / title'],
          ['agency', 'Agency or ministry'],
          ['region', 'Region / country'],
        ].map(([field, label]) => (
          <div key={field}>
            <label className="block text-[11px] uppercase tracking-wider text-neutral-500 mb-1">
              {label}
            </label>
            <input
              type="text"
              required
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        ))}

        <div>
          <label className="block text-[11px] uppercase tracking-wider text-neutral-500 mb-1">
            Justification
          </label>
          <textarea
            rows={3}
            value={form.justification}
            onChange={(e) => setForm({ ...form, justification: e.target.value })}
            className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold rounded-lg text-sm"
        >
          Submit for review
        </button>
      </form>
    </div>
  )
}
