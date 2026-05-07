function CourseCard({ title, category, price, emoji }) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm">
      <div className="text-5xl p-10 bg-gray-100 flex justify-center">
        {emoji}
      </div>

      <div className="p-5">
        <p className="text-sm text-gray-500">{category}</p>

        <h2 className="text-xl font-bold mt-2">{title}</h2>

        <div className="flex justify-between items-center mt-4">
          <p className="font-bold">{price}</p>

          <button className="bg-black text-white px-4 py-2 rounded-lg">
            Enroll
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;