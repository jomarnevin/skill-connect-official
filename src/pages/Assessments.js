import Layout from "../components/Layout";
import Editor from "@monaco-editor/react";

export default function Assessments() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4 text-green-400">
        Coding Assessment
      </h1>

      <Editor
        height="400px"
        defaultLanguage="javascript"
        theme="vs-dark"
      />

      <button className="mt-4 bg-green-600 px-6 py-2 rounded">
        Submit Code
      </button>
    </Layout>
  );
}