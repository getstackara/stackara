'use client'

import { useState } from 'react'

interface EmailFormProps {
  email: string
  status: 'idle' | 'loading' | 'success' | 'error'
  message: string
  onChange: (val: string) => void
  onSubmit: () => void
}

function EmailForm({ email, status, message, onChange, onSubmit }: EmailFormProps) {
  if (status === 'success') {
    return (
      <div className="bg-teal-500/20 border border-teal-500 rounded-xl px-6 py-4 max-w-md mx-auto">
        <p className="text-teal-400 font-semibold">✓ {message}</p>
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-2 max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          placeholder="Enter your work email"
          value={email}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
          className="flex-1 px-4 py-3 rounded-xl text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        <button
          onClick={onSubmit}
          disabled={status === 'loading'}
          className="bg-teal-500 hover:bg-teal-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors disabled:opacity-50 whitespace-nowrap"
        >
          {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
        </button>
      </div>
      {status === 'error' && (
        <p className="text-red-400 text-sm text-center">{message}</p>
      )}
    </div>
  )
}

export default function Home() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async () => {
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email')
      setStatus('error')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage("You're on the list! We'll be in touch soon.")
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <nav className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <span className="text-xl font-bold text-slate-900">Stackara</span>
        <a href="mailto:hello.stackara@gmail.com" className="text-sm text-gray-500 hover:text-teal-500">
          Contact
        </a>
      </nav>

      <section className="bg-slate-900 text-white px-6 py-24 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-wider mb-4">
            AI-Powered SaaS Audit
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Your company is paying for software{' '}
            <span className="text-teal-400">nobody uses.</span>
          </h1>
          <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto">
            Stackara connects to your billing tools and finds wasted SaaS
            subscriptions in 5 minutes. The average startup saves $4,200/month.
          </p>
          <EmailForm
            email={email}
            status={status}
            message={message}
            onChange={setEmail}
            onSubmit={handleSubmit}
          />
          <p className="text-gray-500 text-sm mt-4">Free to join. No credit card required.</p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { stat: '30–40%', desc: 'of SaaS budget wasted on average' },
            { stat: '$4,200', desc: 'average monthly savings per company' },
            { stat: '5 min', desc: 'to get your full audit report' },
          ].map((item) => (
            <div key={item.stat}>
              <p className="text-4xl font-bold text-slate-900">{item.stat}</p>
              <p className="text-gray-500 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            How Stackara works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Connect', desc: 'Link your billing tools — Stripe, Brex, Ramp, or Google Workspace. Takes 2 minutes.' },
              { step: '02', title: 'Analyze', desc: 'Our AI scans every subscription, finds duplicates, unused tools, and overpriced tiers.' },
              { step: '03', title: 'Save', desc: 'Get a full savings report. Cancel or downgrade with one click. Keep the money.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-16 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Stop paying for software nobody uses.
          </h2>
          <p className="text-gray-300 mb-8">
            First 100 companies get free lifetime access.
          </p>
          <EmailForm
            email={email}
            status={status}
            message={message}
            onChange={setEmail}
            onSubmit={handleSubmit}
          />
        </div>
      </section>

      <footer className="py-8 px-6 text-center text-gray-400 text-sm">
        <p>© 2026 Stackara. All rights reserved.</p>
        <p className="mt-1">
          <a href="mailto:hello.stackara@gmail.com" className="hover:text-teal-500">
            hello.stackara@gmail.com
          </a>
        </p>
      </footer>
    </main>
  )
}