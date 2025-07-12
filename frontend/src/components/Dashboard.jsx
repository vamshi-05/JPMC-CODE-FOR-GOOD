import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const initialAudits = [
  {
    id: 1,
    title: "Walking Audit – Sector 21",
    ward: "Ward 5",
    location: "Sector 21 Main Road",
    date: "2025-07-15",
    time: "08:30 AM",
    coordinator: "Anjali Mehta",
    image: "https://source.unsplash.com/featured/?sidewalk",
    description: "Join the walking audit in Sector 21 to report road safety issues such as potholes, poor signage, and blocked footpaths.",
    status: "Registered",
  },
  {
    id: 2,
    title: "Walking Audit – Gandhi Nagar",
    ward: "Ward 12",
    location: "Gandhi Nagar Main Street",
    date: "2025-07-20",
    time: "09:00 AM",
    coordinator: "Meera Singh",
    image: "https://source.unsplash.com/featured/?urban",
    description: "Help us assess road safety conditions in Gandhi Nagar. Volunteers will walk the neighborhood and log any hazards.",
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Walking Audit – Shivaji Park",
    ward: "Ward 7",
    location: "Shivaji Park Lane",
    date: "2025-07-22",
    time: "07:30 AM",
    coordinator: "Rahul Verma",
    image: "https://source.unsplash.com/featured/?street",
    description: "Join us at Shivaji Park for a detailed street audit. Look for potholes, damaged footpaths, and other safety risks.",
    status: "Upcoming",
  },
]

const Dashboard = () => {
  const navigate = useNavigate()
  const [audits, setAudits] = useState(initialAudits)
  const [selectedAudit, setSelectedAudit] = useState(null)

  const registered = audits.filter(a => a.status === 'Registered')
  const upcoming = audits.filter(a => a.status === 'Upcoming')

  const handleRegister = (auditId) => {
    const confirmed = window.confirm("Are you sure you want to register for this walking audit?")
    if (confirmed) {
      setAudits(prev =>
        prev.map(a =>
          a.id === auditId ? { ...a, status: 'Registered' } : a
        )
      )
      setSelectedAudit(null)
    }
  }

  const AuditCard = ({ audit }) => (
    <div
      onClick={() => {
        if (audit.status === 'Upcoming') {
          setSelectedAudit(audit)
        } else {
          navigate(`/audit/${audit.id}`)
          window.scrollTo(0, 0)
        }
      }}
      className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 bg-white'
    >
      <img className='bg-blue-50 h-40 w-full object-cover' src={audit.image} alt={audit.title} />
      <div className='p-4'>
        <div className='flex items-center gap-2 text-sm text-center text-green-500'>
          <p className='w-2 h-2 bg-green-500 rounded-full'></p>
          <p>{audit.status}</p>
        </div>
        <p className='text-gray-900 text-lg font-medium'>{audit.title}</p>
        <p className='text-gray-600 text-sm'>{audit.location}</p>
      </div>
    </div>
  )

  const AuditSection = ({ title, data }) => (
    <div className='w-full'>
      <h2 className='text-2xl font-semibold text-center mb-2'>{title}</h2>
      <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
        {data.length > 0 ? (
          data.map((audit, index) => <AuditCard key={index} audit={audit} />)
        ) : (
          <p className='text-gray-500 text-center col-span-full'>No audits.</p>
        )}
      </div>
    </div>
  )

  const AuditDetailsModal = ({ audit, onClose, onRegister }) => (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 px-4'>
      <div className='max-w-xl w-full bg-[#f9f9f9] border border-gray-200 rounded-lg p-6 relative'>
        <button onClick={onClose} className='absolute top-2 right-3 text-gray-600 text-xl'>&times;</button>
        <h1 className='text-2xl font-semibold text-center mb-4'>{audit.title}</h1>

        <div className='flex flex-col gap-2 mb-4 text-sm'>
          <Detail label="Coordinator" value={audit.coordinator} />
          <Detail label="Ward" value={audit.ward} />
          <Detail label="Location" value={audit.location} />
          <Detail label="Date" value={audit.date} />
          <Detail label="Time" value={audit.time} />
        </div>

        <p className='text-sm text-gray-700 leading-relaxed mb-6'>{audit.description}</p>

        <div className='flex gap-4 justify-center'>
          <button
            onClick={() => onRegister(audit.id)}
            className='bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600 transition'
          >
            Register
          </button>
          <button
            onClick={onClose}
            className='bg-gray-100 text-gray-800 px-6 py-2 rounded-md border border-gray-300 hover:bg-gray-200 transition'
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )

  const Detail = ({ label, value }) => (
    <div>
      <strong>{label}:</strong> {value}
    </div>
  )

  return (
    <div className='flex flex-col items-center gap-8 my-16 text-gray-900 md:mx-10'>
      <div className='text-center'>
        <h1 className='text-3xl font-medium'>Hello, Katyayani 👋</h1>
        <p className='text-gray-600 mt-2 text-sm'>Here’s a summary of your walking audits.</p>
      </div>

      <AuditSection title="Registered Audits" data={registered} />
      <AuditSection title="Upcoming Walking Audits" data={upcoming} />

      <button
        onClick={() => {
          navigate('/audits')
          window.scrollTo(0, 0)
        }}
        className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10'
      >
        See All Audits
      </button>

      {selectedAudit && (
        <AuditDetailsModal
          audit={selectedAudit}
          onClose={() => setSelectedAudit(null)}
          onRegister={handleRegister}
        />
      )}
    </div>
  )
}

export default Dashboard
