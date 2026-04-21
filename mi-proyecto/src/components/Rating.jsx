export default function Rating({ rating, setRating }) {
  return (
    <div className="flex gap-2 flex-wrap justify-center">
      {[1,2,3,4,5,6,7,8,9,10].map((n) => (
        <input
          key={n}
          type="checkbox"
          checked={n <= rating}
          onChange={() => setRating(n)}
          className="w-5 h-5"
        />
      ))}
    </div>
  );
}