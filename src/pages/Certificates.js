import Layout from "../components/Layout";

export default function Certificates() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6 text-green-400">
        Blockchain Certificates
      </h1>

      <div className="bg-gray-900 p-6 rounded-xl border border-green-700">
        <h2 className="text-lg">React Development</h2>
        <p>Score: 90%</p>
        <p className="text-sm text-gray-500">TX: 0xabc123...</p>
      </div>
    </Layout>
  );
}