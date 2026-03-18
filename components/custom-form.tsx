"use client";

import { useEffect, useState } from "react";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<FormData> & {
  captcha?: string;
  file?: string;
};

export default function CustomerForm() {
  // ✅ Lazy init (fixes sessionStorage + React warning)
  const [form, setForm] = useState<FormData>(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("formData");
      return saved
        ? JSON.parse(saved)
        : { name: "", email: "", subject: "", message: "" };
    }
    return { name: "", email: "", subject: "", message: "" };
  });

  const [errors, setErrors] = useState<Errors>({});
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [success, setSuccess] = useState("");

  // ✅ No useEffect setState issue
  const [num1] = useState(() => Math.floor(Math.random() * 10));
  const [num2] = useState(() => Math.floor(Math.random() * 10));

  const [dragging, setDragging] = useState(false);

  // Auto-save
  useEffect(() => {
    sessionStorage.setItem("formData", JSON.stringify(form));
  }, [form]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors: Errors = {};

    if (form.name.trim().length < 2)
      newErrors.name = "Name must be at least 2 characters";

    if (!/^\S+@\S+\.\S+$/.test(form.email))
      newErrors.email = "Invalid email format";

    if (form.subject.trim().length < 5)
      newErrors.subject = "Subject must be at least 5 characters";

    if (form.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";

    if (parseInt(captcha) !== num1 + num2)
      newErrors.captcha = "Incorrect answer";

    return newErrors;
  };

  // File upload handler
  const processFiles = (newFiles: File[]) => {
    const totalSize =
      [...files, ...newFiles].reduce((acc, f) => acc + f.size, 0) /
      1024 /
      1024;

    if (totalSize > 25) {
      setErrors({ file: "Total file size must not exceed 25MB" });
      return;
    }

    setFiles([...files, ...newFiles]);
    setErrors({});
  };

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    processFiles(Array.from(e.target.files));
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  // Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    await new Promise((res) => setTimeout(res, 2000));

    sessionStorage.removeItem("formData");
    sessionStorage.setItem("submittedData", JSON.stringify(form));

    setSuccess("Message successfully delivered");

    setForm({ name: "", email: "", subject: "", message: "" });
    setFiles([]);
    setCaptcha("");
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full"
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="text-red-500">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        {errors.email && <p className="text-red-500">{errors.email}</p>}
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block font-medium">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        {errors.subject && <p className="text-red-500">{errors.subject}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        {errors.message && <p className="text-red-500">{errors.message}</p>}
      </div>

      {/* File Upload with Drag & Drop */}
      <div className="space-y-3">
        <label className="block font-medium">Attachments</label>

        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition cursor-pointer
            ${
              dragging
                ? "border-black bg-gray-100"
                : "border-gray-300 hover:border-gray-400"
            }`}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            processFiles(Array.from(e.dataTransfer.files));
          }}
        >
          <p className="text-sm text-gray-600">
            Drag & drop files here or click to upload
          </p>

          <input
            type="file"
            multiple
            onChange={handleFiles}
            className="hidden"
            id="fileUpload"
          />

          <label
            htmlFor="fileUpload"
            className="inline-block mt-3 px-4 py-2 bg-black text-white rounded cursor-pointer"
          >
            Browse Files
          </label>
        </div>

        {errors.file && <p className="text-red-500 text-sm">{errors.file}</p>}

        {files.length > 0 ? (
          <div className="space-y-2">
            {files.map((file, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-gray-100 hover:bg-gray-200 transition rounded-md px-3 py-2"
              >
                <div className="text-sm">
                  <p className="font-medium">{file.name}</p>
                  <p className="text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400">No files selected</p>
        )}
      </div>

      {/* CAPTCHA */}
      <div>
        <label className="block font-medium">
          What is {num1} + {num2}?
        </label>
            <input
                value={captcha}
                onChange={(e) => {
                setCaptcha(e.target.value);
                setErrors((prev) => ({ ...prev, captcha: undefined }));
                }}
                className="border p-2"
            />
        {errors.captcha && <p className="text-red-500">{errors.captcha}</p>}
      </div>

      {/* Success */}
      {success && <p className="text-green-600">{success}</p>}

      <button
        type="submit"
        disabled={loading}
        className="bg-black text-white px-4 py-2"
      >
        {loading ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}