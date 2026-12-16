
// AuthIntro.tsx
interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "2012", label: "Founded" },
  { value: "40K+", label: "Graduates" },
  { value: "50+", label: "Partner Companies" },
  { value: "5", label: "Branches" },
  { value: "20", label: "Diplomas Available" },
];

export default function AuthIntro() {
  return (
    <div className="max-w-4xl w-full">
      {/* العنوان الرئيسي والوصف */}
      <div className="mb-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-[#233287] mb-4">
          Route Posts
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-2xl leading-relaxed">
          Connect with friends and the world around you on Route Posts.
        </p>
      </div>

      {/* الكارد (البطاقة) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 max-w-[600px]">
        {/* عنوان البطاقة */}
        <h2 className="text-sm font-bold text-[#233287] tracking-wider uppercase mb-2">
          ABOUT ROUTE ACADEMY
        </h2>

        {/* العنوان الفرعي */}
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
          Egypt's Leading IT Training Center Since 2012
        </h3>

        {/* الفقرة النصية */}
        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8">
          Route Academy is the premier IT training center in Egypt, established
          in 2012. We specialize in delivering high-quality training courses in
          programming, web development, and application development. We've
          identified the unique challenges people may face when learning new
          technology and made efforts to provide strategies to overcome them.
        </p>

        {/* شبكة الإحصائيات (Stats Grid) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-blue-50/50 p-5 rounded-xl border border-blue-100/50"
            >
              <p className="text-[#233287] text-xl font-bold mb-1">
                {item.value}
              </p>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
