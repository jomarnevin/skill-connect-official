import Layout from "../components/Layout";

export default function Dashboard() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold text-green-400 mb-6">
        Welcome Back 👋
      </h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gray-900 p-6 rounded-xl border border-green-700">
          <h2 className="text-lg">AI Match Score</h2>
          <p className="text-4xl text-green-500 mt-2">94%</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl border border-green-700">
          <h2 className="text-lg">Applications</h2>
          <p className="text-4xl text-green-500 mt-2">7</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl border border-green-700">
          <h2 className="text-lg">Certificates</h2>
          <p className="text-4xl text-green-500 mt-2">4</p>
        </div>
      </div>
    </Layout>
  );
}