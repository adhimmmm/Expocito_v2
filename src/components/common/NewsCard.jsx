const NewsCard = (props) => {
  const { image, title, description = "deskripsion", date = Date() } = props;

  return (
    <div className="bg-white rounded-md shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 group">
      <div className="h-52 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      </div>
      <div className="p-6 flex flex-col grow">
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-red-600 transition-colors">{title}</h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed">{description}</p>
        <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-50">
          <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{date}</span>
          <button className="bg-[#00205b] hover:bg-[#1c62e3] text-white text-[10px] font-black px-4 py-2 rounded-full transition-transform active:scale-95 cursor-pointer">READ MORE</button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
