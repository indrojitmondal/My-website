import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DocumentsDashboard = () => {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);

  const [link, setLink] = useState("");

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);

    const newFiles = files.map((file) => ({
      id: Date.now() + Math.random(),
      type: "File",
      name: file.name,
      url: URL.createObjectURL(file),
      date: new Date().toLocaleDateString(),
    }));

    setItems((prev) => [...prev, ...newFiles]);
  };

  const handleAddLink = (e) => {
    e.preventDefault();

    if (!link.trim()) return;

    const newLink = {
      id: Date.now(),
      type: "Link",
      name: link,
      url: link,
      date: new Date().toLocaleDateString(),
    };

    setItems((prev) => [...prev, newLink]);

    setLink("");
  };

  const handleDelete = (id) => {
    setItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("documentsAuth");
    navigate("/my-documents");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-xl shadow p-6 mb-6 flex flex-col md:flex-row justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              My Documents
            </h1>

            <p className="text-gray-500 mt-1">
              Manage your important files and links
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>

        {/* Add Documents */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          {/* File Upload */}
          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-4">
              Upload File
            </h2>

            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="w-full border border-dashed border-gray-400 p-4 rounded-lg cursor-pointer"
            />

            <p className="text-sm text-gray-500 mt-3">
              You can select multiple files.
            </p>

          </div>

          {/* Add Link */}
          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-4">
              Add Link
            </h2>

            <form onSubmit={handleAddLink} className="flex gap-2">

              <input
                type="url"
                placeholder="https://example.com"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg"
              >
                Add
              </button>

            </form>

          </div>

        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">

          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">
              My Files & Links
            </h2>
          </div>

          {items.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              No files or links added yet.
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left px-6 py-4">
                      #
                    </th>

                    <th className="text-left px-6 py-4">
                      Type
                    </th>

                    <th className="text-left px-6 py-4">
                      Name / Link
                    </th>

                    <th className="text-left px-6 py-4">
                      Date
                    </th>

                    <th className="text-left px-6 py-4">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {items.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-t hover:bg-gray-50"
                    >

                      <td className="px-6 py-4">
                        {index + 1}
                      </td>

                      <td className="px-6 py-4">

                        {item.type === "File" ? (
                          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                            File
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                            Link
                          </span>
                        )}

                      </td>

                      <td className="px-6 py-4">

                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline break-all"
                        >
                          {item.name}
                        </a>

                      </td>

                      <td className="px-6 py-4 text-gray-500">
                        {item.date}
                      </td>

                      <td className="px-6 py-4">

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default DocumentsDashboard;