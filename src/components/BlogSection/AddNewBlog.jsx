import { useForm } from "react-hook-form";

const AddNewBlog = () => {

  // React Hook Form
  const { register, handleSubmit } = useForm();
  
  const onSubmit = (data) => {
    alert("Form Submitted");
    console.log(data);
  };

  return (
    <div className="flex items-center justify-center p-4 sm:p-8">
      <div className="bg-white w-full max-w-3xl rounded-lg p-6 border shadow-md">
        <h2 className="text-4xl font-bold mb-6 text-center">Add a New Blog</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
            {/* User Image */}
            <div className="mb-4">
              <label
                htmlFor="userImage"
                className="block text-sm font-medium text-gray-700"
              >
                User Image
              </label>
              <input
                type="file"
                id="userImage"
                className="mt-1 block w-full text-sm text-gray-500 border rounded-md p-2"
                accept="image/*"
                required
                {...register("userImage")}
              />
            </div>

            {/* Cover Image */}
            <div className="mb-4">
              <label
                htmlFor="coverImage"
                className="block text-sm font-medium text-gray-700"
              >
                Blog Cover Image
              </label>
              <input
                type="file"
                id="coverImage"
                className="mt-1 block w-full text-sm text-gray-500 border rounded-md p-2"
                accept="image/*"
                required
                {...register("coverImage")}
              />
            </div>
          </div>

          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
            {/* User Name */}
            <div className="mb-4">
              <label
                htmlFor="userName"
                className="block text-sm font-medium text-gray-700"
              >
                User Name
              </label>
              <input
                type="text"
                id="userName"
                className="mt-1 block w-full text-sm border rounded-md p-3"
                placeholder="Enter your name"
                required
                {...register("userName")}
              />
            </div>
            {/* User Email */}
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Your Email
              </label>
              <input
                type="email"
                id="email"
                className="mt-1 block w-full text-sm border rounded-md p-3"
                placeholder="Enter your email"
                required
                {...register("email")}
              />
            </div>
          </div>

          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
            {/* Date */}
            <div className="mb-4">
              <label
                htmlFor="date"
                className="block text-sm font-medium text-gray-700"
              >
                Date
              </label>
              <input
                type="date"
                id="date"
                className="mt-1 block w-full text-sm border rounded-md p-3"
                required
                {...register("date")}
              />
            </div>

            {/* Category */}
            <div className="mb-4">
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700"
              >
                Category
              </label>
              <select
                id="category"
                className="mt-1 block w-full text-sm border rounded-md p-3"
                required
                {...register("category")}
              >
                <option value="">Select Department</option>
                <option value="HR">Human Resources</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="IT">IT</option>
              </select>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-4">
            <label
              htmlFor="heading"
              className="block text-sm font-medium text-gray-700"
            >
              Heading
            </label>
            <input
              type="text"
              id="heading"
              className="mt-1 block w-full text-sm border rounded-md p-3"
              placeholder="Enter the blog heading"
              required
              {...register("heading")}
            />
          </div>

          {/* Long Description */}
          <div className="mb-4">
            <label
              htmlFor="longDescription"
              className="block text-sm font-medium text-gray-700"
            >
              Long Description
            </label>
            <textarea
              id="longDescription"
              className="mt-1 block w-full text-sm border rounded-md p-2"
              placeholder="Enter the long description"
              rows="5"
              required
              {...register("longDescription")}
            ></textarea>
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <input
              type="submit"
              value="Submit Blog"
              className="btn primary-btn w-full px-6 py-2 font-semibold"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNewBlog;
