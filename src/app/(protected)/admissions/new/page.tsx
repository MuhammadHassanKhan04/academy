"use client";
export const dynamic = 'force-dynamic';
import React, { useState, useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createClient } from "@supabase/supabase-js";
import { toast } from "sonner";
// const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

// Supabase client will be created inside component

// ----- Validation schema -----
const admissionSchema = z.object({
  // Student Info
  photo: z.any().optional(),
  fullName: z.string().min(1, "Name required"),
  age: z.coerce.number().min(5, "Too young").max(100),
  dob: z.string().refine((d) => !isNaN(Date.parse(d)), { message: "Invalid DOB" }),
  phone: z.string().min(7),
  studentEmail: z.string().email(),
  cnic: z.string().optional(),
  bForm: z.string().optional(),
  address: z.string().min(1),
  // Guardian Info
  guardianName: z.string().min(1),
  guardianPhone: z.string().min(7),
  guardianCnic: z.string().optional(),
  // Course Info
  courseType: z.enum(["Tuition", "IT", "AI"]),
  courseId: z.string().min(1),
  batchTiming: z.string().min(1),
  admissionDate: z.string().refine((d) => !isNaN(Date.parse(d)), { message: "Invalid date" }),
  fee: z.coerce.number().min(0),
});

type AdmissionForm = z.infer<typeof admissionSchema>;

export default function NewAdmissionPage() {
  const [supabase, setSupabase] = useState<any>(null);

  useEffect(() => {
    const client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    setSupabase(client);
  }, []);

  const [courses, setCourses] = useState<Array<{ id: string; name: string; fee: number }>>([]);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  // Load current user ID
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }: any) => {
  const user = data.user;
  if (user) setUserId(user.id);
});
      if (user) setUserId(user.id);
    });
  }, [supabase]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionForm>({ resolver: zodResolver(admissionSchema) });

  // Load courses for selected type
  const selectedType = watch("courseType");
  useEffect(() => {
    if (!supabase || !selectedType || !userId) return;
    const fetchCourses = async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("id, name, fee")
        .eq("type", selectedType)
        .eq("owner_id", userId);
      if (error) {
        toast.error("Failed to load courses");
        return;
      }
      setCourses(data as any);
    };
    fetchCourses();
  }, [selectedType, supabase, userId]);

  // Watch course selection to auto‑fill fee & batch timing (simplified example)
  const selectedCourse = watch("courseId");
  useEffect(() => {
    const course = courses.find((c) => c.id === selectedCourse);
    if (course) setValue("fee", course.fee);
  }, [selectedCourse, courses, setValue]);

  const onSubmit: SubmitHandler<AdmissionForm> = async (data) => {
    if (!supabase) { toast.error("Supabase client not ready"); return; }
    try {
      // 1️⃣ Upload photo if present
      let photoUrl = null;
      if (data.photo && data.photo[0]) {
        const file = data.photo[0];
        const { error: uploadErr } = await supabase.storage
          .from("student-photos")
          .upload(`public/${file.name}`, file, { upsert: true });
        if (uploadErr) throw uploadErr;
        const { data: publicData } = supabase.storage.from("student-photos").getPublicUrl(`public/${file.name}`);
        photoUrl = publicData?.publicUrl;
      }

      // 2️⃣ Save admission record
      const admissionId = `ADM-${Date.now()}`;
      const { error: insertErr } = await supabase.from("admissions").insert({
        id: admissionId,
        student_name: data.fullName,
        age: data.age,
        dob: data.dob,
        phone: data.phone,
        email: data.studentEmail,
        cnic: data.cnic,
        b_form: data.bForm,
        address: data.address,
        guardian_name: data.guardianName,
        guardian_phone: data.guardianPhone,
        guardian_cnic: data.guardianCnic,
        course_id: data.courseId,
        batch_timing: data.batchTiming,
        admission_date: data.admissionDate,
        fee: data.fee,
        photo_url: photoUrl,
      });
      if (insertErr) throw insertErr;

      toast.success("Admission saved successfully");

      // 3️⃣ Email PDF (admission form) – call API route
      await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ admissionId, email: data.studentEmail, photoUrl }),
      });

      // 4️⃣ Email ID Card (admin) – call new route
      await fetch("/api/id-card-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: admissionId,
          studentName: data.fullName,
          email: "hassankhan034304@gmail.com", // admin email per request
          photoUrl,
        }),
      });
    } catch (err: any) {
      console.error(err);
      toast.error(err.message ?? "Submission failed");
    }
  };

  // Photo preview handler
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("photo", e.target.files);
      const reader = new FileReader();
      reader.onload = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow-elegant">
      <h1 className="text-3xl font-display mb-6 text-center">New Student Admission</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
        {/* ---------- Student Info ---------- */}
        <section className="border-l-4 border-primary pl-4">
          <h2 className="text-xl font-semibold mb-3">Student Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Photo (max 4 MB)</label>
              <input type="file" accept="image/*" {...register("photo")}
                onChange={handlePhotoChange}
                className="w-full border rounded p-2" />
              {photoPreview && (
                <img src={photoPreview} alt="Preview" className="mt-2 h-24 object-cover rounded" />
              )}
            </div>
            <div>
              <label className="block mb-1">Full Name</label>
              <input type="text" {...register("fullName")} className="w-full border rounded p-2" />
              {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Age</label>
              <input type="number" {...register("age", { valueAsNumber: true })} className="w-full border rounded p-2" />
              {errors.age && <p className="text-sm text-red-500">{errors.age.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Date of Birth</label>
              <input type="date" {...register("dob")} className="w-full border rounded p-2" />
              {errors.dob && <p className="text-sm text-red-500">{errors.dob.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Phone</label>
              <input type="tel" {...register("phone")} className="w-full border rounded p-2" />
              {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Email</label>
              <input type="email" {...register("studentEmail")} className="w-full border rounded p-2" />
              {errors.studentEmail && <p className="text-sm text-red-500">{errors.studentEmail.message}</p>}
            </div>
            <div>
              <label className="block mb-1">CNIC (optional)</label>
              <input type="text" {...register("cnic")} className="w-full border rounded p-2" />
            </div>
            <div>
              <label className="block mb-1">B‑Form (optional)</label>
              <input type="text" {...register("bForm")} className="w-full border rounded p-2" />
            </div>
            <div className="md:col-span-2">
              <label className="block mb-1">Address</label>
              <textarea {...register("address")} className="w-full border rounded p-2" rows={2} />
              {errors.address && <p className="text-sm text-red-500">{errors.address.message}</p>}
            </div>
          </div>
        </section>

        {/* ---------- Guardian Info ---------- */}
        <section className="border-l-4 border-primary pl-4">
          <h2 className="text-xl font-semibold mb-3">Father / Guardian Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Name</label>
              <input type="text" {...register("guardianName")} className="w-full border rounded p-2" />
              {errors.guardianName && <p className="text-sm text-red-500">{errors.guardianName.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Phone</label>
              <input type="tel" {...register("guardianPhone")} className="w-full border rounded p-2" />
              {errors.guardianPhone && <p className="text-sm text-red-500">{errors.guardianPhone.message}</p>}
            </div>
            <div>
              <label className="block mb-1">CNIC (optional)</label>
              <input type="text" {...register("guardianCnic")} className="w-full border rounded p-2" />
            </div>
          </div>
        </section>

        {/* ---------- Course Info ---------- */}
        <section className="border-l-4 border-primary pl-4">
          <h2 className="text-xl font-semibold mb-3">Course Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Course Type</label>
              <select {...register("courseType")} className="w-full border rounded p-2">
                <option value="">Select type</option>
                <option value="Tuition">Tuition</option>
                <option value="IT">IT</option>
                <option value="AI">AI</option>
              </select>
              {errors.courseType && <p className="text-sm text-red-500">{errors.courseType.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Course</label>
              <select {...register("courseId")} className="w-full border rounded p-2" disabled={!selectedType}>
                <option value="">Select course</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              {errors.courseId && <p className="text-sm text-red-500">{errors.courseId.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Batch Timing</label>
              <input type="text" {...register("batchTiming")} className="w-full border rounded p-2" placeholder="e.g., Mon‑Fri 5‑7 pm" />
              {errors.batchTiming && <p className="text-sm text-red-500">{errors.batchTiming.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Admission Date</label>
              <input type="date" {...register("admissionDate")} className="w-full border rounded p-2" />
              {errors.admissionDate && <p className="text-sm text-red-500">{errors.admissionDate.message}</p>}
            </div>
            <div>
              <label className="block mb-1">Fee (auto‑filled)</label>
              <input type="number" {...register("fee", { valueAsNumber: true })} className="w-full border rounded p-2" readOnly />
            </div>
          </div>
        </section>

        {/* ---------- Action Buttons ---------- */}
        <div className="flex space-x-4 justify-end mt-4">
          <button type="submit" disabled={isSubmitting}
            className="px-6 py-2 bg-primary text-white rounded shadow-elegant hover:bg-primary/90 transition">
            {isSubmitting ? "Saving..." : "Save"}
          </button>
          <button type="button" onClick={async () => {
            // Trigger PDF email (admission) – reuse same data without saving again
            await fetch("/api/admissions", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ admissionId: "temporary", email: watch("studentEmail"), photoUrl: null }),
            });
            toast.success("Admission PDF emailed");
          }}
            className="px-6 py-2 bg-gray-600 text-white rounded shadow-elegant hover:bg-gray-600/90 transition">
            Email PDF
          </button>
          <button type="button" onClick={async () => {
            await fetch("/api/id-card-email", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                studentId: "temp-id",
                studentName: watch("fullName"),
                email: "hassankhan034304@gmail.com",
                photoUrl: null,
              }),
            });
            toast.success("ID Card emailed to admin");
          }}
            className="px-6 py-2 bg-indigo-700 text-white rounded shadow-elegant hover:bg-indigo-700/90 transition">
            Generate ID Card
          </button>
        </div>
      </form>
    </div>
  );
}
