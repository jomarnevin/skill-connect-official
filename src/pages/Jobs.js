import Layout from "../components/Layout";

export default function Jobs() {
  return (
    <Layout>
      <div className="mb-6">
        <input
          placeholder="Search jobs..."
          className="w-full p-4 bg-black border border-green-600 rounded-xl"
        />
      </div>

      <div className="space-y-6">
        <div className="bg-gray-900 p-6 rounded-xl border border-green-700">
          <h2 className="text-xl font-bold">Frontend Developer</h2>
          <p className="text-gray-400">Remote • React • 2+ Years</p>
          <button className="mt-4 bg-green-600 px-4 py-2 rounded">
            Apply
          </button>
        </div>
      </div>
    </Layout>
  );
}