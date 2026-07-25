import { FiBarChart2, FiCheckCircle, FiDownload, FiPhoneCall } from 'react-icons/fi'
import Card from './Card'

const sidebarItems = [
  {
    icon: <FiPhoneCall className="text-red-500" />,
    title: 'Respond to Buyer Enquiries',
    description: 'Stay on top of buyer conversations and convert stronger leads faster.',
  },
  {
    icon: <FiCheckCircle className="text-red-500" />,
    title: 'Connect with Matching Buyers',
    description: 'Reach high-intent buyers who match your property profile and location.',
  },
  {
    icon: <FiDownload className="text-red-500" />,
    title: 'Download App',
    description: 'Manage listings, track leads, and publish updates from anywhere.',
  },
]

const Sidebar = () => (
  <aside className="lg:sticky lg:top-24 lg:self-start">
    <div className="space-y-4">
      {sidebarItems.map((item) => (
        <Card key={item.title} className="flex items-start gap-3">
          <div className="rounded-2xl bg-red-50 p-3 text-xl">{item.icon}</div>
          <div>
            <h4 className="font-semibold text-slate-800">{item.title}</h4>
            <p className="mt-1 text-sm leading-6 text-slate-500">{item.description}</p>
          </div>
        </Card>
      ))}
      <Card className="bg-gradient-to-br from-red-500 to-rose-600 text-white">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/20 p-3 text-xl"><FiBarChart2 /></div>
          <div>
            <h4 className="font-semibold">Boost property visibility</h4>
            <p className="mt-1 text-sm text-red-50">Premium placement helps your listing stand out among buyers.</p>
          </div>
        </div>
      </Card>
    </div>
  </aside>
)

export default Sidebar
