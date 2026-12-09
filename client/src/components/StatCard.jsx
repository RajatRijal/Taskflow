import { stats } from "../data/stats.js";
function StatCard() {
  const colorStyles = {
  "text-blue-500": "bg-blue-100",
  "text-green-500": "bg-green-100",
  "text-amber-500": "bg-amber-100",
  "text-red-500": "bg-red-100",
};
  return (
    <section className="grid w-full grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;
        const backgroundColor = colorStyles[item.color] ;

        return (
          <article
            key={item.label}
            className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {item.label}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {item.value}
                </p>
              </div>
              <div
                className={`rounded-xl p-2.5 transition-colors ${backgroundColor} group-hover:bg-slate-100`}
              >
                <Icon
                  aria-hidden="true"
                  className={`h-5 w-5 ${item.color}`}
                  strokeWidth={1.8}
                />
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default StatCard;
