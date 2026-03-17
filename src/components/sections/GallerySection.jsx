import Button from "../common/Button";

const GallerySection = () => {
  const photos = [
    { id: 1, src: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", className: "col-span-2 md:col-span-2 md:row-span-2" },
    { id: 2, src: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", className: "col-span-2 md:col-span-3 md:row-span-2" },
    { id: 3, src: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", className: "col-span-1 md:col-span-1 md:row-span-1" },
    { id: 4, src: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", className: "col-span-1 md:col-span-1 md:row-span-1" },
    { id: 5, src: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", className: "col-span-2 md:col-span-4 md:row-span-2" },
    { id: 6, src: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", className: "col-span-2 md:col-span-2 md:row-span-2" },
  ];

  return (
    <section className="bg-white py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex justify-between items-end">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Our Activity Gallery</h2>
            <div className="h-1 w-20 bg-[#00205b] mt-2" />
          </div>
          <Button style="text-[#00205b] font-semibold hover:underline text-sm md:text-base">View More →</Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 auto-rows-[200px] md:auto-rows-[150px]">
          {photos.map((photo) => (
            <div key={photo.id} className={`relative overflow-hidden group rounded-lg shadow-sm transition-all ${photo.className}`}>
              <img src={photo.src} alt="School Activity" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 cursor-pointer" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
