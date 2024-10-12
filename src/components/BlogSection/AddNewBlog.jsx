const AddNewBlog = () => {
  return (
    <div className="mt-10">
      <div className=" w-full h-[70vh] md:h-screen flex justify-center items-center ">
        <div className="bg-white w-full max-w-3xl rounded-lg p-6 relative">
          {/* Close/Delete Icon */}

          <h2 className="text-2xl font-semibold mb-6 text-center">
            Add a New Blog
          </h2>

          <form>
            {/* User Image */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                User Image
              </label>
              <input
                type="file"
                className="mt-1 block w-full text-sm text-gray-500 border rounded-md p-2"
              />
            </div>

            {/* Date */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Date
              </label>
              <input
                type="date"
                className="mt-1 block w-full text-sm border rounded-md p-2"
              />
            </div>

            {/* User Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                User Name
              </label>
              <input
                type="text"
                className="mt-1 block w-full text-sm border rounded-md p-2"
                placeholder="Enter your name"
              />
            </div>

            {/* Cover Image */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Cover Image
              </label>
              <input
                type="file"
                className="mt-1 block w-full text-sm text-gray-500 border rounded-md p-2"
              />
            </div>

            {/* Heading */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Heading
              </label>
              <input
                type="text"
                className="mt-1 block w-full text-sm border rounded-md p-2"
                placeholder="Enter the blog heading"
              />
            </div>

            {/* Long Description */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Long Description
              </label>
              <textarea
                className="mt-1 block w-full text-sm border rounded-md p-2"
                placeholder="Enter the long description"
                rows="5"
              ></textarea>
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <select
                id="Category"
                className="mt-1 block w-full text-sm border rounded-md p-2"
              >
                <option>Select Department</option>
                <option>Human Resources</option>
                <option>Finance</option>
                <option>Marketing</option>
                <option>Sales</option>
                <option>IT</option>
              </select>
            </div>

            {/* CTA */}
            <div className="flex justify-center">
              <button
                type="submit"
                className="btn primary-btn px-6 py-2 font-semibold"
              >
                Submit Blog
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddNewBlog;
