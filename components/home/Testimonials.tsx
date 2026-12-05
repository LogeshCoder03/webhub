import { Star } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { getApprovedTestimonials } from "@/services/testimonial.service";
import { connection } from "next/server";

export const TestimonialSkeleton = () => {
  return (
    <>
      {Array.from({ length: 3 }).map((_, idx) => (
        <Skeleton
          className="w-96 p-8 rounded-3xl flex flex-col gap-y-2 bg-white dark:bg-neutral-900 border"
          key={idx}
        >
          <Skeleton className="h-4 w-30 bg-gray-200" />
          <Skeleton className="h-8 w-full bg-gray-200" />
          <Skeleton className="h-4 w-20 bg-gray-200" />
        </Skeleton>
      ))}
    </>
  );
};

export default async function Testimonials() {
  await connection();
  const data = await getApprovedTestimonials();
  return (
    <section className="w-full py-20">
      <div className="max-w-7xl mx-auto px-6">
        {data.data.length !== 0 && (
          <h2 className="text-center text-4xl font-bold mb-12">
            What Our <span className="text-indigo-600">Clients Say</span>
          </h2>
        )}
        <div className="grid md:grid-cols-3 gap-8">
          {data.data.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border
                border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-lg
                hover:-translate-y-2 transition-all"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: Number(item.ratings) }).map(
                  (rating, idx) => (
                    <Star
                      key={idx}
                      className="w-5 h-5 fill-yellow-500 text-yellow-500"
                    />
                  ),
                )}
              </div>

              <p className="text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed">
                {item.message}
              </p>

              <div className="mt-6">
                <p className="text-lg font-semibold text-neutral-900 dark:text-white capitalize">
                  {item.user.username}
                </p>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm">
                  {item.user.profession}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
