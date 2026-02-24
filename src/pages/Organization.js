import Layout from "../components/Layout";

export default function Organization() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6 text-green-400">
        Organization Settings
      </h1>

      <input
        placeholder="Organization Name"
        className="w-full p-3 bg-black border border-green-600 rounded"
      />

      <button className="mt-4 bg-green-600 px-6 py-2 rounded">
        Save
      </button>
    </Layout>
  );
}