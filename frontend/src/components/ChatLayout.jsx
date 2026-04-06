import Layout from './Layout'

export default function ChatLayout({ children }) {
  return (
    <Layout>
      <div className="flex flex-col h-full overflow-hidden">
        {children}
      </div>
    </Layout>
  )
}
