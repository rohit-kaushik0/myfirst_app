type StudentCardProps = {
  name: string;
  course: string;
  rollNumber: string | number;
};

export default function StudentCard({
  name,
  course,
  rollNumber,
}: StudentCardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {name}
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Course:{" "}
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              {course}
            </span>
          </p>
        </div>
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          Roll No: {rollNumber}
        </span>
      </div>
    </article>
  );
}
