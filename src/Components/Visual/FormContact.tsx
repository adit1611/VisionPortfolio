'use client'
import { ChartBarIcon } from 'lucide-react'
import React, { useState } from 'react'

function FormContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    socialmedia: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data: { ok?: boolean; error?: string } = await response
        .json()
        .catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send your query.')
      }

      setStatus('Query sent successfully!')
      setFormData({
        name: '',
        email: '',
        socialmedia: '',
        message: '',
      })
    } catch (err) {
      setStatus(
        err instanceof Error ? err.message : 'Something went wrong. Try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='relative w-full h-190 border-r-4 border-r-olive-400 rounded-r-4xl max-sm:border-b-4 max-sm:border-r-0 max-sm:border-b-olive-400 max-sm:rounded-b-4xl '>
      <h2 className='text-4xl text-white flex justify-center-safe items-center gap-2 font-poppins xs:text-xs'>
        Ask your query <ChartBarIcon />
      </h2>
      <div className='form_section w-full h-3/5 p-2.5 flex justify-center items-center font-bacasime xs:w-screen '>
        <form
          onSubmit={handleSubmit}
          className='w-full flex-col space-y-8 text-3xl max-sm:text-2xl text-left text-white space-x-6 max-sm:space-y-4 xl:mt-48 gap-20 max-lg:w-full max-sm:mt-64 max-lg:mt-54 max-lg:space-y-4 max-lg:space-x-8 md:mt-60'
        >
          <label htmlFor='name'>Name :</label>
          <input
            type='text'
            id='name'
            name='name'
            required
            placeholder='Rudra'
            value={formData.name}
            onChange={handleChange}
            className='w-9/12 focus:rounded-2xl focus:border-4 h-20 focus:border-slate-400 bg-none p-5 placeholder:shadow-sm focus:outline-none rounded-4xl max-sm:w-7/12 max-sm:h-16 max-lg:h-14 max-lg:w-6/12'
          />
          <br />

          <label htmlFor='email'>Email :</label>
          <input
            type='email'
            id='email'
            name='email'
            required
            placeholder='Enter Your Email'
            value={formData.email}
            onChange={handleChange}
            className='w-9/12 focus:rounded-2xl focus:border-4 h-24 focus:border-slate-400 bg-none p-5 placeholder:shadow-sm focus:outline-none rounded-4xl max-sm:h-16 max-sm:w-7/12 max-lg:w-8/12 max-lg:h-18'
          />
          <br />

          <label htmlFor='socialmedia'>Quick 💬Contact/Connect:</label>
          <br />
          <input
            type='text'
            id='socialmedia'
            name='socialmedia'
            placeholder='Your Social MEDIA ID ⓕ💬'
            value={formData.socialmedia}
            onChange={handleChange}
            className='w-full focus:rounded-xl focus:border-4 h-20 max-sm:h-16 max-lg:h-18 focus:border-slate-400 bg-none p-5 placeholder:shadow-sm focus:outline-none rounded-4xl'
          />
          <br />

          <label htmlFor='message'>Message :</label>
          <br />
          <textarea
            id='message'
            name='message'
            required
            rows={2}
            placeholder='Write your query...'
            value={formData.message}
            onChange={handleChange}
            className='w-full focus:rounded-xl focus:border-4 h-24 max-sm:h-18 max-lg:h-20 focus:border-slate-400 bg-none p-5 placeholder:shadow-sm focus:outline-none rounded-4xl resize-none'
          />
          <br />

          <button
            type='submit'
            disabled={loading}
            className='w-full h-24 xs:h-14 bg-purple-600/45 rounded-4xl hover:text-xl hover:font-bubblegum outline-2 outline-purple-600/15 border-2 border-purple-400 hover:border-0 hover:ring-4 hover:ring-inset hover:ring-pink-600/70 hover:font-stretch-125% disabled:opacity-60'
          >
            {loading ? 'Sending...' : 'Send'}
          </button>

          {status && (
            <p className='text-xl max-sm:text-base text-center text-white/90'>
              {status}
            </p>
          )}
        </form>
      </div>
    </div>
  )
}

export default FormContact