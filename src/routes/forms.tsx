import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/forms')({
  component: FormsPage,
})

function FormsPage() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    password: '',
    age: '',
    phone: '',
    website: '',
    bio: '',
    country: '',
    skills: [] as string[],
    gender: '',
    birthdate: '',
    appointmentTime: '',
    satisfaction: '5',
    avatar: null as File | null,
    newsletter: false,
    terms: false,
  })

  const skillOptions = ['JavaScript', 'Python', 'Java', 'TypeScript', 'Go', 'Rust']
  const countryOptions = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France']

  function validate() {
    const e: Record<string, string> = {}
    if (!formValues.fullName.trim()) e.fullName = 'Full name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) e.email = 'Enter a valid email address.'
    if (formValues.password.length < 8) e.password = 'Password must be at least 8 characters.'
    if (!formValues.age || Number(formValues.age) < 18) e.age = 'You must be at least 18.'
    if (!formValues.country) e.country = 'Please select a country.'
    if (!formValues.gender) e.gender = 'Please select a gender.'
    if (!formValues.terms) e.terms = 'You must accept the terms.'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSubmitted(true)
  }

  function toggle(arr: string[], val: string) {
    return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
  }

  if (submitted) {
    return (
      <div data-testid="form-success" className="text-center py-16">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-2xl font-bold mb-2">Form Submitted!</h2>
        <p className="text-gray-500 mb-6">All fields validated and submitted successfully.</p>
        <button
          data-testid="reset-btn"
          onClick={() => { setSubmitted(false); setFormValues({ ...formValues, fullName: '', email: '', password: '', age: '', phone: '', website: '', bio: '', country: '', skills: [], gender: '', birthdate: '', appointmentTime: '', satisfaction: '5', avatar: null, newsletter: false, terms: false }) }}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Reset Form
        </button>
      </div>
    )
  }

  return (
    <div data-testid="forms-page">
      <h1 className="text-3xl font-black mb-1" data-testid="page-title">Forms</h1>
      <p className="text-gray-500 mb-8">Test every type of form input and validation scenario.</p>

      <form data-testid="main-form" onSubmit={handleSubmit} noValidate className="space-y-8">

        {/* Text Inputs Section */}
        <section data-testid="section-text-inputs" className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">Text Inputs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label htmlFor="fullName" className="block text-sm font-medium mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="fullName" name="fullName" type="text"
                data-testid="input-full-name"
                placeholder="Jane Doe"
                value={formValues.fullName}
                onChange={(e) => setFormValues({ ...formValues, fullName: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.fullName ? 'border-red-400' : 'border-gray-300'}`}
              />
              {errors.fullName && <p data-testid="error-full-name" className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email" name="email" type="email"
                data-testid="input-email"
                placeholder="jane@example.com"
                value={formValues.email}
                onChange={(e) => setFormValues({ ...formValues, email: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.email ? 'border-red-400' : 'border-gray-300'}`}
              />
              {errors.email && <p data-testid="error-email" className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password" name="password" type="password"
                data-testid="input-password"
                placeholder="Min. 8 characters"
                value={formValues.password}
                onChange={(e) => setFormValues({ ...formValues, password: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.password ? 'border-red-400' : 'border-gray-300'}`}
              />
              {errors.password && <p data-testid="error-password" className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <div>
              <label htmlFor="age" className="block text-sm font-medium mb-1">
                Age <span className="text-red-500">*</span>
              </label>
              <input
                id="age" name="age" type="number" min={0} max={120}
                data-testid="input-age"
                placeholder="18"
                value={formValues.age}
                onChange={(e) => setFormValues({ ...formValues, age: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.age ? 'border-red-400' : 'border-gray-300'}`}
              />
              {errors.age && <p data-testid="error-age" className="text-red-500 text-xs mt-1">{errors.age}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone</label>
              <input
                id="phone" name="phone" type="tel"
                data-testid="input-phone"
                placeholder="+1 555 000 0000"
                value={formValues.phone}
                onChange={(e) => setFormValues({ ...formValues, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-medium mb-1">Website</label>
              <input
                id="website" name="website" type="url"
                data-testid="input-website"
                placeholder="https://example.com"
                value={formValues.website}
                onChange={(e) => setFormValues({ ...formValues, website: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="bio" className="block text-sm font-medium mb-1">Bio</label>
            <textarea
              id="bio" name="bio"
              data-testid="input-bio"
              rows={3}
              placeholder="Tell us about yourself..."
              value={formValues.bio}
              onChange={(e) => setFormValues({ ...formValues, bio: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-y"
            />
          </div>
        </section>

        {/* Select & Radio Section */}
        <section data-testid="section-selects" className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">Selects & Radio Buttons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label htmlFor="country" className="block text-sm font-medium mb-1">
                Country <span className="text-red-500">*</span>
              </label>
              <select
                id="country" name="country"
                data-testid="select-country"
                value={formValues.country}
                onChange={(e) => setFormValues({ ...formValues, country: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors.country ? 'border-red-400' : 'border-gray-300'}`}
              >
                <option value="">Select a country…</option>
                {countryOptions.map((c) => (
                  <option key={c} value={c} data-testid={`option-${c.toLowerCase().replace(/\s/g, '-')}`}>{c}</option>
                ))}
              </select>
              {errors.country && <p data-testid="error-country" className="text-red-500 text-xs mt-1">{errors.country}</p>}
            </div>

            <div>
              <fieldset>
                <legend className="block text-sm font-medium mb-2">
                  Gender <span className="text-red-500">*</span>
                </legend>
                <div className="flex gap-4" data-testid="radio-group-gender">
                  {['Male', 'Female', 'Non-binary', 'Prefer not to say'].map((g) => (
                    <label key={g} className="flex items-center gap-1.5 text-sm cursor-pointer">
                      <input
                        type="radio" name="gender" value={g}
                        data-testid={`radio-gender-${g.toLowerCase().replace(/\s+/g, '-')}`}
                        checked={formValues.gender === g}
                        onChange={() => setFormValues({ ...formValues, gender: g })}
                        className="accent-indigo-600"
                      />
                      {g}
                    </label>
                  ))}
                </div>
                {errors.gender && <p data-testid="error-gender" className="text-red-500 text-xs mt-1">{errors.gender}</p>}
              </fieldset>
            </div>
          </div>

          <div className="mt-4">
            <fieldset>
              <legend className="block text-sm font-medium mb-2">Skills (multi-select)</legend>
              <div className="flex flex-wrap gap-3" data-testid="checkbox-group-skills">
                {skillOptions.map((skill) => (
                  <label key={skill} className="flex items-center gap-1.5 text-sm cursor-pointer">
                    <input
                      type="checkbox" name="skills" value={skill}
                      data-testid={`checkbox-skill-${skill.toLowerCase()}`}
                      checked={formValues.skills.includes(skill)}
                      onChange={() => setFormValues({ ...formValues, skills: toggle(formValues.skills, skill) })}
                      className="accent-indigo-600 w-4 h-4"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </section>

        {/* Date & Range Section */}
        <section data-testid="section-date-range" className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">Date, Time & Range</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <div>
              <label htmlFor="birthdate" className="block text-sm font-medium mb-1">Date of Birth</label>
              <input
                id="birthdate" name="birthdate" type="date"
                data-testid="input-birthdate"
                value={formValues.birthdate}
                onChange={(e) => setFormValues({ ...formValues, birthdate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label htmlFor="appointmentTime" className="block text-sm font-medium mb-1">Appointment Time</label>
              <input
                id="appointmentTime" name="appointmentTime" type="time"
                data-testid="input-appointment-time"
                value={formValues.appointmentTime}
                onChange={(e) => setFormValues({ ...formValues, appointmentTime: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label htmlFor="satisfaction" className="block text-sm font-medium mb-1">
                Satisfaction: <span data-testid="range-value" className="font-bold text-indigo-600">{formValues.satisfaction}/10</span>
              </label>
              <input
                id="satisfaction" name="satisfaction" type="range" min={1} max={10}
                data-testid="input-satisfaction"
                value={formValues.satisfaction}
                onChange={(e) => setFormValues({ ...formValues, satisfaction: e.target.value })}
                className="w-full accent-indigo-600"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1</span><span>5</span><span>10</span>
              </div>
            </div>
          </div>
        </section>

        {/* File Upload & Toggles */}
        <section data-testid="section-file-toggles" className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-lg mb-4">File Upload & Toggles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label htmlFor="avatar" className="block text-sm font-medium mb-1">Avatar Upload</label>
              <input
                id="avatar" name="avatar" type="file"
                accept="image/*"
                data-testid="input-file-avatar"
                onChange={(e) => setFormValues({ ...formValues, avatar: e.target.files?.[0] ?? null })}
                className="w-full text-sm file:mr-3 file:py-2 file:px-4 file:border-0 file:rounded-lg file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
              {formValues.avatar && (
                <p data-testid="file-name" className="text-xs text-gray-500 mt-1">Selected: {formValues.avatar.name}</p>
              )}
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox" name="newsletter"
                  data-testid="checkbox-newsletter"
                  checked={formValues.newsletter}
                  onChange={(e) => setFormValues({ ...formValues, newsletter: e.target.checked })}
                  className="w-4 h-4 accent-indigo-600"
                />
                <span className="text-sm">Subscribe to newsletter</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox" name="terms"
                  data-testid="checkbox-terms"
                  checked={formValues.terms}
                  onChange={(e) => setFormValues({ ...formValues, terms: e.target.checked })}
                  className={`w-4 h-4 accent-indigo-600 ${errors.terms ? 'outline outline-red-400' : ''}`}
                />
                <span className="text-sm">
                  I accept the <a href="#" className="text-indigo-600 underline">Terms & Conditions</a>
                  <span className="text-red-500 ml-1">*</span>
                </span>
              </label>
              {errors.terms && <p data-testid="error-terms" className="text-red-500 text-xs">{errors.terms}</p>}
            </div>
          </div>
        </section>

        {/* Submit */}
        <div className="flex gap-3">
          <button
            type="submit"
            data-testid="submit-btn"
            className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Submit Form
          </button>
          <button
            type="reset"
            data-testid="clear-btn"
            onClick={() => { setErrors({}); setFormValues({ fullName: '', email: '', password: '', age: '', phone: '', website: '', bio: '', country: '', skills: [], gender: '', birthdate: '', appointmentTime: '', satisfaction: '5', avatar: null, newsletter: false, terms: false }) }}
            className="px-8 py-3 border border-gray-300 text-gray-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
        </div>

        {Object.keys(errors).length > 0 && (
          <div data-testid="form-error-summary" className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="font-semibold text-red-700 mb-1">Please fix the following errors:</p>
            <ul className="text-sm text-red-600 list-disc list-inside">
              {Object.values(errors).map((err, i) => <li key={i}>{err}</li>)}
            </ul>
          </div>
        )}
      </form>
    </div>
  )
}
